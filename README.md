# Recipes

One Markdown file per recipe in `recipes/`. Copy `TEMPLATE.md` to start a new one.

## Soups

- [Chicken Tortilla Soup](recipes/chicken-tortilla-soup.md)
- [Chicken Marsala Mushroom Soup](recipes/chicken-marsala-mushroom-soup.md)

## Chicken mains

- [Chicken Tikka Masala](recipes/chicken-tikka-masala.md)
- [Garlic-Ginger Chicken & Mushroom Stir-Fry](recipes/garlic-ginger-chicken-mushroom-stir-fry.md)
- [Chicken Mushroom Stroganoff](recipes/chicken-mushroom-stroganoff.md)
- [Fish Sauce Caramel Chicken Thighs](recipes/fish-sauce-caramel-chicken-thighs.md)
- [Pan-Seared Garlic Herb Chicken Thighs](recipes/pan-seared-garlic-herb-chicken-thighs.md)
- [Blackened Chicken Thighs Alfredo with Steamed Broccoli](recipes/blackened-chicken-thighs-alfredo.md)

## Noodles

- [Garlic Noodles](recipes/garlic-noodles.md)

## Salmon

- [Lemon-Garlic Salmon with Lemony Orzo & Asparagus](recipes/lemon-garlic-salmon-orzo-asparagus.md)

## Sides

- [Instant Pot Cilantro Lime Jasmine Rice](recipes/instant-pot-cilantro-lime-jasmine-rice.md)
- [Crispy Smashed Butter Gold Potatoes](recipes/crispy-smashed-butter-gold-potatoes.md)

## Full dinners

- [Melting Cabbage + Smashed Potatoes Dinner](recipes/melting-cabbage-smashed-potatoes-dinner.md)

## Website

`docs/index.html` is the site: recipe charts, a servings calculator and prep checkboxes. To add a recipe:

1. Add its Markdown file to `recipes/`.
2. Add its chart to `site/charts.js`.
3. Run `python3 site/build.py`, then commit and push.
