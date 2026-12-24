# Style Compass

Seven questions about what you like and how you live, and you get a personal style guide: a palette, shapes to look for, a small wardrobe that mixes well, and a quick test for "should I buy this?" Then pack for a trip from that same wardrobe, within your bag's weight limit.

[Try it](https://lakshmiprasanna93.github.io/style-compass/) · [Pack for a trip](https://lakshmiprasanna93.github.io/style-compass/trip.html)

## What you get

- **A palette** of three base colours and four accents, from eight palettes
- **Shapes to look for and skip**, with fabrics that suit your weather and the laundry you'll really do
- **A capsule wardrobe**, with the number of outfits it makes
- **A buying check** for anything you're tempted by: does the colour fit, does it go with three things you own, will you wear it 30 times, and would you want it at full price?

- **A packing list that fits.** Say how long you're away, the weather, your plans and the bag's limit. It names the pieces to take from your wardrobe and how many outfits they make

## How it works

The outfit count is tops × bottoms, plus dresses, each worn alone or with any of the layers.

The colour check compares your item with your palette in CIELAB, a colour space built to match how different two colours look to the eye. A distance under 25 counts as a fit.

When a bag is over the limit, the packing list drops things in this order:

1. Nice-to-haves, such as a book, heaviest first
2. Extra clothes, down to three days' worth, and it tells you how often you'll need to wash
3. Useful things you could buy or borrow

It never drops a must-have. If those alone are too heavy, it says so instead of hiding something you need.

## Choices I made

- **One project, not two.** I first built the packing list as a separate tool. A list that says "3 tops" is less useful than one that knows which three, so it now uses your wardrobe.

- **No questions about size or body shape.** Most style quizzes start there and hand out rules about hiding things. This one asks what you like.
- **Laundry is a question.** If you only machine wash, it never suggests linen or wool, however well they'd suit you.
- **The buying check can say no.** Three out of four is "Sleep on it". Two or fewer is "Leave it".

- **Clothes stop at a week.** A 30-night trip needs a washing machine, not 30 tops. With laundry, it stops at four days.
- **Heavy things are worn.** Coats and boots go on the "wear on the way" list and don't count towards the bag.

## How it was made

| | |
|---|---|
| **My contribution** | The idea is mine, and so was the call to merge trip packing into it. I set the product direction and decided what shipped. |
| **Development** | AI-assisted, under my direction. |
| **AI in the product** | **None.** The style guide and the packing list come from rules and formulas. |
| **Evidence and docs** | 23 tests. No PRD, and no user testing yet. |

## What it can't do

Eight palettes and four shapes can't cover everyone. Colours on a screen also differ from fabric, so treat the palette as a direction.

The wardrobe is a suggestion, not a record of what you own. Packing weights are rough averages, not measurements, so weigh the bag before you leave. It doesn't check airline rules, liquids limits or visas.

## Run it

Open `index.html`. For the 23 tests, with Node 18 or later:

```bash
node --test
```

One test runs all 5,184 possible sets of answers and checks that each gives a complete guide.

`engine.js` holds the style guide and `trip.js` the packing list, with items, weights and quantities in one table at the top.

## What I'd add next

- Your real wardrobe, so the outfit count uses what you own
- Picking a colour from a photo
