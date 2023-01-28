export type MenuItem = {
  name: string;
  href: string;
}

export const pages: MenuItem[] = [
  { name: 'About Me', href: '/about' },
  { name: 'Contacts', href: '/contacts' },
  { name: 'Price', href: '/price' },
  { name: 'Terms', href: '/terms' },
  // { name: 'Blog', href: '/blog' },
  { name: 'Portfolio', href: '/portfolio' },
];

export const portfolioMenuItems: MenuItem[] = [
  { name: 'Overview', href: '/portfolio' },
  { name: 'Retouch', href: '' },
  { name: 'Blog', href: '' }
];

export const logoName: string = 'ALEKSANDROVA RETOUCH';


export const IMPORTANT = `
My reputation is very important to me, so I guarantee that I publish your photos in my portfolio only with your consent, and do not distribute them to third parties.
We can also agree that I do not use the original photo, but only the result, if this is important to you.
Average order lead time: 2-7 days. Terms depend on the amount of work, the workload of my schedule and holidays.
All orders are processed in the queue order.
`

export const termsOfCooperation = `
I work on 100% prepayment. I send photos as soon as they are ready or all at once, as you prefer.
Work using TS (technical specification) and references.
• If you do not have TS (technical specification), then I will help you in compiling, it's quick and easy.
• I make a test photo with a watermark. If you like everything, then you pay for the order and I remove the watermark.`

export const workStages = `
1. You send original photos, reference and TS.
2. We discuss the details: terms, prices, what needs to be worked out in the photo.
3. After payment, I start work.
4. We validate the completed photos.
5. We make edits, according to TS, if necessary.
If the edits were not discussed in TS, then they are paid separately.
6. After the final agreement, I send a download link.
`
export const edits = `
1. I make edits only within TS, and, of course, if I made mistakes.
2. All additional edits that were not included in TS are paid separately, because it is an extra time and effort.
3. Edits are accepted within 2-3 days, from the moment of receipt of the finished work.
4. Editing time is I-2 days.
`



