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
    "slug": "m-sand-guide",
    "tag": "M Sand",
    "read": "3 min read",
    "texture": "tx-stone",
    "title": "M Sand: what it is and where to use it",
    "excerpt": "Manufactured sand explained: how it is made, where it works best and what to check before it goes into your mix.",
    "body": [
      [
        "How M Sand is made",
        "M Sand is produced by crushing hard stone and screening it into fine, evenly graded particles. Because it is made in a plant, the grading is more consistent from load to load."
      ],
      [
        "Where it works best",
        "M Sand is used for concrete in footings, slabs, beams and columns, and for block and brick masonry mortar."
      ],
      [
        "What to check",
        "Look for a uniform grey colour and evenly sized grains. Rub a handful between your palms: excess fine dust that sticks to your hands should be low."
      ],
      [
        "Mixing tips",
        "Follow the mix design from your engineer. Because M Sand grains are angular, masons may adjust water slightly to get a workable mix."
      ]
    ]
  },
  {
    "slug": "aggregate-sizes",
    "tag": "Blue Metals",
    "read": "3 min read",
    "title": "Blue metal sizes, explained",
    "excerpt": "Why 20 mm, 40 mm and other blue metal sizes each have their place on site.",
    "body": [
      [
        "20 mm blue metal",
        "The everyday size for RCC work: slabs, beams, columns and footings. It packs well around reinforcement and gives a strong, workable mix."
      ],
      [
        "40 mm blue metal",
        "Used where concrete is thick and lightly reinforced, such as PCC beds under footings, mass concrete and road base layers."
      ],
      [
        "12 mm and 6 mm",
        "Smaller sizes suit thin sections, precast items, and places where bars are closely spaced."
      ],
      [
        "What good blue metal looks like",
        "Hard, angular blue granite stones with clean surfaces and little dust. Too much dust or clay weakens the bond with cement, so ask for well-screened material."
      ]
    ],
    "texture": "tx-stone"
  },
  {
    "slug": "p-sand-vs-m-sand",
    "tag": "P Sand",
    "read": "3 min read",
    "texture": "tx-cement",
    "title": "P Sand or M Sand: which goes where",
    "excerpt": "Two sands, two jobs. A simple guide to using P Sand for plastering and M Sand for concrete.",
    "body": [
      [
        "The short answer",
        "Use M Sand for concrete and masonry, and P Sand for plastering. They are graded differently for their jobs."
      ],
      [
        "Why P Sand for plaster",
        "P Sand is finer, so it spreads smoothly and leaves an even surface on walls and ceilings with fewer surface cracks."
      ],
      [
        "Why M Sand for concrete",
        "M Sand's coarser, angular grains bind well with cement and blue metal to make strong concrete."
      ],
      [
        "Ordering both",
        "For most homes you will need both. Tell us your plinth area or stage of work and we will help you plan quantities with your engineer's estimate."
      ]
    ]
  }
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
