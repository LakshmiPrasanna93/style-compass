# Style Compass

Seven questions about what you like and how you live, and you get a personal style guide: a palette, shapes to look for, a small wardrobe that mixes well, and a quick test for "should I buy this?"

[Try it](https://lakshmiprasanna93.github.io/style-compass/)

## What you get

- **A palette** of three base colours and four accents, from eight palettes
- **Shapes to look for and skip**, with fabrics that suit your weather and the laundry you'll really do
- **A capsule wardrobe**, with the number of outfits it makes
- **A buying check** for anything you're tempted by: does the colour fit, does it go with three things you own, will you wear it 30 times, and would you want it at full price?

## How it works

The outfit count is tops × bottoms, plus dresses, each worn alone or with any of the layers.

The colour check compares your item with your palette in CIELAB, a colour space built to match how different two colours look to the eye. A distance under 25 counts as a fit.

## Choices I made

- **No questions about size or body shape.** Most style quizzes start there and hand out rules about hiding things. This one asks what you like.
- **Laundry is a question.** If you only machine wash, it never suggests linen or wool, however well they'd suit you.
- **The buying check can say no.** Three out of four is "Sleep on it". Two or fewer is "Leave it".

## What it can't do

Eight palettes and four shapes can't cover everyone. Colours on a screen also differ from fabric, so treat the palette as a direction.

## Run it

Open `index.html`. For the 10 tests, with Node 18 or later:

```bash
node --test
```

One test runs all 5,184 possible sets of answers and checks that each gives a complete guide.

## What I'd add next

- Your real wardrobe, so the outfit count uses what you own
- Picking a colour from a photo
