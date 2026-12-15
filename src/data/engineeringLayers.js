export const ENGINEERING_LAYERS = [
  {
    id: 'architectural-envelope',
    number: '01',
    refCode: 'SYS-ENV-01',
    title: 'Architectural Envelope',
    shortLabel: 'Envelope & Facade',
    description:
      'The building envelope defines its external form and contributes to functional, environmental and architectural considerations.',
    coordinationNote:
      'Coordinates exterior cladding, fenestration clearances, weather protection and slab-edge alignment with the structural grid.',
    color: '#42C4E5',
    badgeClass: 'bg-[#42C4E5]/15 text-[#0E6D87] border-[#42C4E5]/40',
  },
  {
    id: 'structural-framework',
    number: '02',
    refCode: 'SYS-FRM-02',
    title: 'Structural Framework',
    shortLabel: 'Primary Frame',
    description:
      'The structural framework provides a coordinated system of elements designed to transfer relevant forces through the building.',
    coordinationNote:
      'Integrates primary beam grids, lateral stability arrangements and service penetration zones within a unified spatial layout.',
    color: '#2457F5',
    badgeClass: 'bg-[#2457F5]/12 text-[#2457F5] border-[#2457F5]/35',
  },
  {
    id: 'floor-systems',
    number: '03',
    refCode: 'SYS-FLR-03',
    title: 'Floor Systems',
    shortLabel: 'Horizontal Diaphragms',
    description:
      'Floor systems support intended usage and contribute to the overall structural arrangement.',
    coordinationNote:
      'Establishes horizontal level continuity, span arrangement, service routing coordination and vertical movement allowances.',
    color: '#10243A',
    badgeClass: 'bg-[#10243A]/10 text-[#10243A] border-[#10243A]/30',
  },
  {
    id: 'vertical-elements',
    number: '04',
    refCode: 'SYS-VRT-04',
    title: 'Vertical Elements',
    shortLabel: 'Columns & Cores',
    description:
      'Columns, walls and other vertical structural elements contribute to the transfer of loads according to the selected structural system.',
    coordinationNote:
      'Maintains vertical alignment across storeys while coordinating core circulation spaces and architectural partition layouts.',
    color: '#28785D',
    badgeClass: 'bg-[#28785D]/12 text-[#28785D] border-[#28785D]/35',
  },
  {
    id: 'foundation-system',
    number: '05',
    refCode: 'SYS-FND-05',
    title: 'Foundation System',
    shortLabel: 'Substructure Transfer',
    description:
      'Foundations transfer structural actions to the supporting ground according to project-specific engineering design.',
    coordinationNote:
      'Bridges superstructure column grids with subsurface strata conditions identified through project-specific geotechnical input.',
    color: '#C96B37',
    badgeClass: 'bg-[#C96B37]/12 text-[#A75224] border-[#C96B37]/35',
  },
  {
    id: 'ground-conditions',
    number: '06',
    refCode: 'SYS-GND-06',
    title: 'Ground Conditions',
    shortLabel: 'Supporting Strata',
    description:
      'Ground conditions influence foundation selection, site preparation and other engineering considerations.',
    coordinationNote:
      'Encompasses soil stratigraphy, moisture variability and site drainage context evaluated by qualified geotechnical professionals.',
    color: '#6E5A47',
    badgeClass: 'bg-[#6E5A47]/12 text-[#5A4837] border-[#6E5A47]/35',
  },
];

export const STRUCTURAL_LAB_NOTICE =
  'Conceptual educational visualisation only. Not a structural model, approved engineering drawing or construction instruction.';
