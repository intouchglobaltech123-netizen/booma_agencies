// Blog posts. Example topics written as general guidance; edit or replace freely.
export type Post = { slug: string; tag: string; read: string; texture: string; title: string; excerpt: string; body: [string, string][] };

export const posts: Post[] = [
  {
    "slug": "right-cement",
    "tag": "Cement",
    "read": "4 min read",
    "title": "Choosing the right cement for each stage",
    "excerpt": "Foundations, slabs and plaster each ask something different of the mix. A quick guide to matching cement to the job.",
    "body": [
      [
        "The two types you will hear about most",
        "Most building work in Tamil Nadu uses either OPC (Ordinary Portland Cement) or PPC (Portland Pozzolana Cement). OPC gains strength quickly and comes in grades such as 43 and 53. PPC gains strength more slowly but tends to give a denser, more durable finish over time."
      ],
      [
        "Structural work",
        "For RCC slabs, beams and columns, follow the grade your structural engineer specifies. Faster early strength matters when formwork needs to come off on schedule, which is why OPC is often chosen for structural concrete."
      ],
      [
        "Masonry, plastering and flooring",
        "PPC is widely used for brickwork mortar, plastering and flooring. Its slower setting gives masons more working time and helps reduce shrinkage cracks."
      ],
      [
        "Storage and freshness",
        "Cement loses strength once it absorbs moisture. Store bags off the ground on a pallet, away from walls, covered, and use older stock first. Check the manufacturing date on the bag and avoid bags with hard lumps."
      ]
    ],
    "texture": "tx-cement"
  },
  {
    "slug": "tmt-sizes",
    "tag": "Steel",
    "read": "5 min read",
    "title": "Reading TMT bar sizes and grades",
    "excerpt": "What the numbers on reinforcement bars mean, and how diameters are chosen for slabs, beams and columns.",
    "body": [
      [
        "What the grade means",
        "TMT bars are marked with a grade such as Fe 415, Fe 500, Fe 500D or Fe 550. The number is the minimum yield strength in N/mm². A 'D' grade has higher ductility, which helps a structure flex rather than snap under sudden loads."
      ],
      [
        "Common diameters",
        "Bars are sold by diameter, typically 8, 10, 12, 16, 20, 25 and 32 mm. Smaller sizes are used for stirrups and slab mesh; larger sizes carry the main load in beams, columns and footings."
      ],
      [
        "Who decides the size",
        "Bar size, spacing and grade come from your structural drawings. Never substitute a smaller diameter or a lower grade to save cost without your engineer's approval."
      ],
      [
        "Quick checks when buying",
        "Look for the brand and grade rolled onto the bar, an even rib pattern, and no heavy rust or cracks at the bends. Ask for the test certificate for the batch."
      ]
    ],
    "texture": "tx-steel"
  },
  {
    "slug": "aggregate-sizes",
    "tag": "Jallis",
    "read": "3 min read",
    "title": "Aggregate sizes, explained",
    "excerpt": "Why 20 mm, 40 mm and other gradings each have their place on site.",
    "body": [
      [
        "20 mm jalli",
        "The everyday size for RCC work: slabs, beams, columns and footings. It packs well around reinforcement and gives a strong, workable mix."
      ],
      [
        "40 mm jalli",
        "Used where concrete is thick and lightly reinforced, such as PCC beds under footings, mass concrete and road base layers."
      ],
      [
        "12 mm and 6 mm",
        "Smaller sizes suit thin sections, precast items, and places where bars are closely spaced."
      ],
      [
        "What good aggregate looks like",
        "Angular, hard stones with clean surfaces and little dust. Too much dust or clay weakens the bond with cement, so ask for washed or well-screened material where possible."
      ]
    ],
    "texture": "tx-stone"
  },
  {
    "slug": "brick-quality",
    "tag": "Bricks",
    "read": "3 min read",
    "title": "How to check brick quality on site",
    "excerpt": "Simple checks for size, colour, sound and strength before bricks go into your walls.",
    "body": [
      [
        "Size and shape",
        "Good bricks are uniform in size with straight edges and sharp corners, so mortar joints stay even."
      ],
      [
        "Colour and texture",
        "Look for an even colour throughout the load. Very pale bricks may be under-burnt; very dark or twisted ones may be over-burnt."
      ],
      [
        "The sound test",
        "Strike two bricks together. A clear ringing sound usually means a well-burnt brick; a dull thud suggests a weak one."
      ],
      [
        "Strength and water absorption",
        "A good brick should not break when dropped flat from about one metre. For absorption, weigh a dry brick, soak it for 24 hours and weigh it again; lower absorption generally means a stronger, more durable brick."
      ]
    ],
    "texture": "tx-brick"
  }
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
