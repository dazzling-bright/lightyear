import { useState } from 'react'
import {
  Box, Grid, Text, VStack, HStack, Button, Input,
  Select, Tabs, TabList, Tab, TabPanels, TabPanel,
  FormControl, FormLabel,
} from '@chakra-ui/react'

const inputStyles = {
  bg: 'stellar.bg', border: '1px solid', borderColor: 'stellar.border',
  borderRadius: '2px', color: 'stellar.text', fontSize: 'sm',
  _placeholder: { color: 'stellar.muted' },
  _focus: { borderColor: 'brand.500', boxShadow: '0 0 0 1px #C8963E' },
}
const labelStyles = {
  fontSize: 'xs' as const, fontFamily: 'mono', color: 'stellar.muted',
  letterSpacing: '0.1em', textTransform: 'uppercase' as const,
}

// --- Local calculation functions (no backend required) ---

function calcConcrete(length_m: number, width_m: number, depth_m: number, mix_ratio: string) {
  const wet = length_m * width_m * depth_m
  const dry = wet * 1.54
  const ratios: Record<string, [number, number, number]> = {
    '1:1:2': [1, 1, 2], '1:1.5:3': [1, 1.5, 3],
    '1:2:4': [1, 2, 4], '1:3:6': [1, 3, 6],
  }
  const [c, s, a] = ratios[mix_ratio] ?? [1, 2, 4]
  const sum = c + s + a
  const bags = Math.ceil((c / sum) * dry * 1440 / 50)
  const sand = +((s / sum) * dry).toFixed(2)
  const agg = +((a / sum) * dry).toFixed(2)
  return {
    materials: { cement_bags: `${bags} bags (50 kg each)`, sharp_sand: `${sand} m³`, granite_aggregate: `${agg} m³` },
    estimated_cost_ngn: {
      cement: bags * 10000, sand: Math.round(sand * 45000),
      aggregate: Math.round(agg * 55000),
      total: bags * 10000 + Math.round(sand * 45000) + Math.round(agg * 55000),
    },
    notes: [
      `Wet volume: ${wet.toFixed(3)} m³ — Dry volume: ${dry.toFixed(3)} m³`,
      'Prices based on 2024 Nigerian market rates.',
      'Add 5–10% extra for wastage and over-ordering.',
    ],
  }
}

function calcBlocks(wall_length_m: number, wall_height_m: number, block_size: string, num_openings: number, opening_width_m: number, opening_height_m: number) {
  const wallArea = wall_length_m * wall_height_m
  const openings = num_openings * opening_width_m * opening_height_m
  const net = Math.max(0, wallArea - openings)
  const blocks = Math.ceil(net * 10 * 1.1)
  const price = block_size === '9inch' ? 1200 : 900
  const mortar = Math.ceil(blocks / 50)
  return {
    materials: {
      blocks_required: `${blocks} ${block_size} blocks`,
      cement_for_mortar: `${mortar} bags`,
      sharp_sand: `${(mortar * 0.03).toFixed(2)} m³`,
    },
    estimated_cost_ngn: {
      blocks: blocks * price, mortar_cement: mortar * 10000,
      total: blocks * price + mortar * 10000,
    },
    notes: [
      `Net wall area: ${net.toFixed(2)} m² (after ${num_openings} opening(s))`,
      'Includes 10% wastage allowance.',
      `Block price: ₦${price.toLocaleString()} each — 2024 rates.`,
    ],
  }
}

function calcPaint(area_sqm: number, coats: number) {
  const tiers = [
    { name: 'budget', cov: 8, price: 1500 },
    { name: 'mid_range', cov: 10, price: 3500 },
    { name: 'premium', cov: 12, price: 6000 },
  ]
  const r = tiers.map(t => {
    const L = (area_sqm * coats) / t.cov
    const tins = Math.ceil(L / 4)
    return { name: t.name, tins, cost: tins * 4 * t.price }
  })
  return {
    materials: {
      budget: `${r[0].tins} × 4L tins`,
      mid_range: `${r[1].tins} × 4L tins`,
      premium: `${r[2].tins} × 4L tins`,
    },
    estimated_cost_ngn: {
      budget: r[0].cost, mid_range: r[1].cost, premium: r[2].cost,
      total: r[1].cost,
    },
    notes: [
      `Area: ${area_sqm} m² × ${coats} coat(s)`,
      'Budget ≈ ₦1,500/L · Mid-range ≈ ₦3,500/L · Premium ≈ ₦6,000/L',
      'Actual coverage varies by surface texture and paint brand.',
    ],
  }
}

function calcRoof(length_m: number, width_m: number, pitch_deg: number) {
  const rad = (pitch_deg * Math.PI) / 180
  const rafter = (width_m / 2) / Math.cos(rad)
  const area = rafter * length_m * 2
  const longSpan = Math.ceil((area / 1.08) * 1.1)
  const stoneTiles = Math.ceil((area / 1.19) * 1.1)
  return {
    materials: {
      actual_roof_area: `${area.toFixed(2)} m²`,
      long_span_sheets: `${longSpan} sheets (0.6m × 1.8m)`,
      stone_coated_tiles: `${stoneTiles} tiles`,
    },
    estimated_cost_ngn: {
      long_span: longSpan * 3500, stone_coated: stoneTiles * 2500,
      total: longSpan * 3500,
    },
    notes: [
      `Rafter: ${rafter.toFixed(2)} m · Roof area: ${area.toFixed(2)} m²`,
      'Includes 10% wastage. Add ridge caps and accessories separately.',
      'Long-span ≈ ₦3,500/sheet · Stone-coated ≈ ₦2,500/tile (2024).',
    ],
  }
}

// --- Result display ---

type CalcResult = {
  materials: Record<string, string>;
  estimated_cost_ngn: Record<string, number>;
  notes: string[];
} | null

function ResultCard({ data }: { data: CalcResult }) {
  if (!data) return null
  return (
    <Box mt={4} p={5} border="1px solid" borderColor="stellar.border" bg="stellar.card">
      <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase" mb={4}>
        Results
      </Text>
      {data.materials && (
        <>
          <Text fontSize="xs" fontFamily="mono" color="stellar.muted" letterSpacing="0.1em" textTransform="uppercase" mb={2}>
            Materials Required
          </Text>
          {Object.entries(data.materials).map(([k, v]) => (
            <HStack key={k} justify="space-between" py={2} borderBottom="1px solid" borderColor="stellar.border">
              <Text fontSize="sm" color="stellar.muted" textTransform="capitalize">{k.replace(/_/g, ' ')}</Text>
              <Text fontSize="sm" fontWeight="700" color="brand.400" fontFamily="mono">{String(v)}</Text>
            </HStack>
          ))}
        </>
      )}
      {data.estimated_cost_ngn && (
        <Box mt={4}>
          <Text fontSize="xs" fontFamily="mono" color="stellar.muted" letterSpacing="0.1em" textTransform="uppercase" mb={2}>
            Estimated Cost (₦)
          </Text>
          {Object.entries(data.estimated_cost_ngn).map(([k, v]) => (
            <HStack key={k} justify="space-between" py={2} borderBottom="1px solid" borderColor="stellar.border">
              <Text fontSize="sm" color={k === 'total' ? 'stellar.text' : 'stellar.muted'} textTransform="capitalize"
                fontWeight={k === 'total' ? '700' : '400'}>
                {k === 'total' ? 'TOTAL' : k.replace(/_/g, ' ')}
              </Text>
              <Text fontSize="sm" fontFamily="mono" color={k === 'total' ? 'brand.400' : 'stellar.light'}
                fontWeight={k === 'total' ? '700' : '400'}>
                ₦{Number(v).toLocaleString()}
              </Text>
            </HStack>
          ))}
        </Box>
      )}
      {data.notes && (
        <Box mt={4} p={3} bg="stellar.bg" border="1px solid" borderColor="stellar.border">
          <Text fontSize="xs" fontFamily="mono" color="brand.500" letterSpacing="0.1em" mb={2}>NOTES</Text>
          {data.notes.map((n, i) => (
            <Text key={i} fontSize="xs" color="stellar.muted" lineHeight="1.7">• {n}</Text>
          ))}
        </Box>
      )}
    </Box>
  )
}

// --- Calculator tabs ---

function ConcreteCalc() {
  const [form, setForm] = useState({ length_m: '', width_m: '', depth_m: '', mix_ratio: '1:2:4' })
  const [result, setResult] = useState<ReturnType<typeof calcConcrete> | null>(null)
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))
  const calculate = () => {
    setResult(calcConcrete(+form.length_m, +form.width_m, +form.depth_m, form.mix_ratio))
  }
  return (
    <VStack spacing={4} align="stretch">
      <Text fontSize="sm" color="stellar.muted" lineHeight="1.8">
        Calculate cement bags, sand, and aggregate for a concrete slab, beam, or column.
      </Text>
      <Grid templateColumns="1fr 1fr 1fr" gap={4}>
        {[['Length (m)', 'length_m'], ['Width (m)', 'width_m'], ['Depth (m)', 'depth_m']].map(([label, key]) => (
          <FormControl key={key}>
            <FormLabel {...labelStyles}>{label}</FormLabel>
            <Input {...inputStyles} type="number" placeholder="0.0" value={(form as any)[key]} onChange={f(key)} />
          </FormControl>
        ))}
      </Grid>
      <FormControl>
        <FormLabel {...labelStyles}>Mix Ratio</FormLabel>
        <Select {...inputStyles} value={form.mix_ratio} onChange={f('mix_ratio')}>
          <option value="1:1:2">1:1:2 (Very Strong — Columns)</option>
          <option value="1:1.5:3">1:1.5:3 (Strong — Beams)</option>
          <option value="1:2:4">1:2:4 (Standard — Slabs)</option>
          <option value="1:3:6">1:3:6 (Light — Blinding)</option>
        </Select>
      </FormControl>
      <Button variant="gold" onClick={calculate}>Calculate</Button>
      <ResultCard data={result} />
    </VStack>
  )
}

function BlockCalc() {
  const [form, setForm] = useState({ wall_length_m: '', wall_height_m: '', block_size: '9inch', num_openings: '0', opening_width_m: '0.9', opening_height_m: '2.1' })
  const [result, setResult] = useState<CalcResult>(null)
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))
  const calculate = () => {
    setResult(calcBlocks(+form.wall_length_m, +form.wall_height_m, form.block_size, +form.num_openings, +form.opening_width_m, +form.opening_height_m))
  }
  return (
    <VStack spacing={4} align="stretch">
      <Text fontSize="sm" color="stellar.muted" lineHeight="1.8">
        Calculate blocks for a wall, with deduction for doors and windows.
      </Text>
      <Grid templateColumns="1fr 1fr" gap={4}>
        <FormControl><FormLabel {...labelStyles}>Wall Length (m)</FormLabel>
          <Input {...inputStyles} type="number" placeholder="10.0" value={form.wall_length_m} onChange={f('wall_length_m')} /></FormControl>
        <FormControl><FormLabel {...labelStyles}>Wall Height (m)</FormLabel>
          <Input {...inputStyles} type="number" placeholder="3.0" value={form.wall_height_m} onChange={f('wall_height_m')} /></FormControl>
      </Grid>
      <Grid templateColumns="1fr 1fr" gap={4}>
        <FormControl><FormLabel {...labelStyles}>Block Size</FormLabel>
          <Select {...inputStyles} value={form.block_size} onChange={f('block_size')}>
            <option value="6inch">6 Inch Block</option>
            <option value="9inch">9 Inch Block</option>
          </Select></FormControl>
        <FormControl><FormLabel {...labelStyles}>No. of Openings</FormLabel>
          <Input {...inputStyles} type="number" placeholder="2" value={form.num_openings} onChange={f('num_openings')} /></FormControl>
      </Grid>
      <Button variant="gold" onClick={calculate}>Calculate</Button>
      <ResultCard data={result} />
    </VStack>
  )
}

function PaintCalc() {
  const [form, setForm] = useState({ area_sqm: '', coats: '2' })
  const [result, setResult] = useState<CalcResult>(null)
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))
  const calculate = () => { setResult(calcPaint(+form.area_sqm, +form.coats)) }
  return (
    <VStack spacing={4} align="stretch">
      <Text fontSize="sm" color="stellar.muted" lineHeight="1.8">
        Calculate paint quantity. Includes budget, mid-range, and premium options.
      </Text>
      <Grid templateColumns="1fr 1fr" gap={4}>
        <FormControl><FormLabel {...labelStyles}>Total Area (m²)</FormLabel>
          <Input {...inputStyles} type="number" placeholder="120" value={form.area_sqm} onChange={f('area_sqm')} /></FormControl>
        <FormControl><FormLabel {...labelStyles}>Number of Coats</FormLabel>
          <Select {...inputStyles} value={form.coats} onChange={f('coats')}>
            <option value="1">1 Coat</option>
            <option value="2">2 Coats (Recommended)</option>
            <option value="3">3 Coats</option>
          </Select></FormControl>
      </Grid>
      <Button variant="gold" onClick={calculate}>Calculate</Button>
      <ResultCard data={result} />
    </VStack>
  )
}

function RoofCalc() {
  const [form, setForm] = useState({ length_m: '', width_m: '', pitch: '25' })
  const [result, setResult] = useState<CalcResult>(null)
  const f = (k: string) => (e: any) => setForm(p => ({ ...p, [k]: e.target.value }))
  const calculate = () => { setResult(calcRoof(+form.length_m, +form.width_m, +form.pitch)) }
  return (
    <VStack spacing={4} align="stretch">
      <Text fontSize="sm" color="stellar.muted" lineHeight="1.8">
        Estimate roofing sheets or tiles for aluminium long-span or stone-coated roofs.
      </Text>
      <Grid templateColumns="1fr 1fr 1fr" gap={4}>
        <FormControl><FormLabel {...labelStyles}>Building Length (m)</FormLabel>
          <Input {...inputStyles} type="number" placeholder="15" value={form.length_m} onChange={f('length_m')} /></FormControl>
        <FormControl><FormLabel {...labelStyles}>Building Width (m)</FormLabel>
          <Input {...inputStyles} type="number" placeholder="10" value={form.width_m} onChange={f('width_m')} /></FormControl>
        <FormControl><FormLabel {...labelStyles}>Roof Pitch (°)</FormLabel>
          <Select {...inputStyles} value={form.pitch} onChange={f('pitch')}>
            <option value="15">15° (Shallow)</option>
            <option value="25">25° (Standard)</option>
            <option value="35">35° (Steep)</option>
            <option value="45">45° (Very Steep)</option>
          </Select></FormControl>
      </Grid>
      <Button variant="gold" onClick={calculate}>Calculate</Button>
      <ResultCard data={result} />
    </VStack>
  )
}

const VIDEOS = [
  { title: 'Foundation Layout Explained', url: 'https://www.youtube.com/watch?v=KIZYoJ5b8YQ', desc: 'Step-by-step guide to setting out a building foundation.' },
  { title: 'Waterproofing a Basement', url: 'https://www.youtube.com/watch?v=9xm6P2-X5wI', desc: 'Techniques for effective basement and below-grade waterproofing.' },
  { title: 'Reinforcement Bar Bending', url: 'https://www.youtube.com/watch?v=Qe0TRf5lUMw', desc: 'How to cut and bend rebar for slabs, columns, and beams.' },
  { title: 'Block Laying for Beginners', url: 'https://www.youtube.com/watch?v=J6P0sT5RKFE', desc: 'Proper technique for laying sandcrete blocks with mortar.' },
  { title: 'Roof Trusses Explained', url: 'https://www.youtube.com/watch?v=nmqxpA8V5Mc', desc: 'How to design and assemble timber roof trusses.' },
  { title: 'Tile Installation Guide', url: 'https://www.youtube.com/watch?v=Ob8a6sGCJeQ', desc: 'Floor and wall tile fixing, grouting, and finishing.' },
]

export default function CalculatorsPage() {
  return (
    <Box maxW="1280px" mx="auto" px={{ base: 4, md: 8 }} py={{ base: 16, md: 20 }}>
      <HStack mb={2}>
        <Box h="1px" w="30px" bg="brand.500" />
        <Text fontFamily="mono" fontSize="xs" color="brand.500" letterSpacing="0.2em" textTransform="uppercase">
          Tools & Resources
        </Text>
      </HStack>
      <Text fontFamily="heading" fontSize={{ base: '2xl', md: '3xl' }} fontWeight="800" color="stellar.text" mb={2}>
        Construction Calculators
      </Text>
      <Text fontSize="sm" color="stellar.muted" mb={10} maxW="560px">
        Quick material estimates based on current Nigerian market rates. Results are indicative — always verify with your engineer or supplier.
      </Text>

      <Grid templateColumns={{ base: '1fr', lg: '1.5fr 1fr' }} gap={8}>
        <Box border="1px solid" borderColor="stellar.border" bg="stellar.card">
          <Tabs variant="unstyled" colorScheme="brand">
            <TabList borderBottom="1px solid" borderColor="stellar.border" overflowX="auto">
              {['Concrete', 'Blocks', 'Paint', 'Roofing'].map(t => (
                <Tab key={t} px={5} py={4} fontSize="xs" fontWeight="600" fontFamily="mono"
                  letterSpacing="0.1em" textTransform="uppercase" color="stellar.muted"
                  _selected={{ color: 'brand.400', borderBottom: '2px solid', borderColor: 'brand.500' }}>
                  {t}
                </Tab>
              ))}
            </TabList>
            <TabPanels>
              <TabPanel p={6}><ConcreteCalc /></TabPanel>
              <TabPanel p={6}><BlockCalc /></TabPanel>
              <TabPanel p={6}><PaintCalc /></TabPanel>
              <TabPanel p={6}><RoofCalc /></TabPanel>
            </TabPanels>
          </Tabs>
        </Box>

        <Box>
          <Text fontFamily="heading" fontSize="xl" fontWeight="700" color="stellar.text" mb={4}>
            How-To Video Library
          </Text>
          <VStack spacing={3} align="stretch">
            {VIDEOS.map(v => (
              <Box key={v.title} as="a" href={v.url} target="_blank" rel="noopener noreferrer"
                p={4} border="1px solid" borderColor="stellar.border" bg="stellar.card"
                role="group" transition="all 0.25s" display="block"
                _hover={{ borderColor: 'brand.700', transform: 'translateX(4px)' }}>
                <HStack spacing={3}>
                  <Box w="36px" h="36px" bg="rgba(200,150,62,0.1)" border="1px solid"
                    borderColor="rgba(200,150,62,0.2)" flexShrink={0}
                    display="flex" alignItems="center" justifyContent="center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#C8963E">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </Box>
                  <Box flex={1}>
                    <Text fontSize="sm" fontWeight="600" color="stellar.text"
                      transition="color 0.2s" sx={{ '[role=group]:hover &': { color: 'brand.400' } }}>
                      {v.title}
                    </Text>
                    <Text fontSize="xs" color="stellar.muted" lineHeight="1.5" mt={0.5}>{v.desc}</Text>
                  </Box>
                </HStack>
              </Box>
            ))}
          </VStack>
        </Box>
      </Grid>
    </Box>
  )
}
