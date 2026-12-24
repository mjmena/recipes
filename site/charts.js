// Each recipe is a tree: o('what to do', ...things it uses), innermost first.
// {2 tbsp} is an amount that scales; {1 onion|onions} also gets a plural.
const o = (op, ...kids) => ({op, kids});
const CHARTS = {
'chicken-tortilla-soup': {group: 'Soups', tree:
  o('serve topped with everything', o('stir in, taste for salt', o('simmer 5 min',
    o('boil, simmer covered 20 min, shred the chicken and return it',
      o('stir 30 sec', o('cook over medium until soft, 5 min', '{1 tbsp} olive oil', '{1 onion|onions}, diced', '{1 jalapeño|jalapeños}, seeded and diced (skip for mild)'),
        '{3 garlic clove|garlic cloves}, minced', '{1 tsp} ground cumin', '{2 tsp} chili powder', '{0.5 tsp} smoked paprika'),
      '{1 can|cans} (14 oz) fire-roasted diced tomatoes', '{4 cup|cups} chicken broth', '{1 tsp} salt', '{1 lb} boneless skinless chicken thighs, whole'),
    '{1 can|cans} (15 oz) black beans, drained', '{1 cup|cups} frozen corn'), '{1 lime|limes}, juiced'),
    '{2 cup|cups} tortilla chips, crushed', '{1 avocado|avocados}', '{0.5 cup|cups} shredded cheese', '{2 tbsp} cilantro')},
'chicken-marsala-mushroom-soup': {group: 'Soups', tree:
  o('top, serve with crusty bread', o('stir in', o('simmer 15 min',
    o('pour in, scrape up the browned bits', o('stir 1 min', o('cook 1 min', o('brown in one layer, 8 min', '{2 tbsp} butter', '{12 oz} cremini mushrooms, sliced'),
      '{2 shallot|shallots}, minced', '{3 garlic clove|garlic cloves}, minced'), '{2 tbsp} flour'), '{0.5 cup|cups} marsala wine (or dry sherry)'),
    '{3 cup|cups} chicken broth', '{1 tsp} fresh thyme leaves',
    o('brown over medium-high, 6 min, set aside', '{1 lb} boneless skinless chicken thighs, bite-size pieces', '{0.5 tsp} salt', '{0.25 tsp} black pepper', '{1 tbsp} olive oil')),
    '{0.5 cup|cups} heavy cream', '{0.5 tsp} salt', '{0.25 tsp} black pepper'), '{0.25 cup|cups} grated parmesan', '{2 tbsp} parsley')},
'chicken-tikka-masala': {group: 'Chicken', tree:
  o('garnish, serve with garlic butter rice and naan', o('cook until chicken is done and sauce is thick, 8–10 min, thin with water if needed',
    o('brown over medium-high in small batches, 3 min per side, keep warm', o('marinate 10 min to 1 hour, or overnight',
      '{28 oz} ({800 g}) boneless skinless chicken thighs, bite-sized pieces', '{1 cup|cups} plain yogurt', '{1.5 tbsp} minced garlic', '{1 tbsp} ginger', '{2 tsp} garam masala', '{1 tsp} turmeric', '{1 tsp} ground cumin', '{1 tsp} Kashmiri chili (or {0.5 tsp} ground red chili powder)', '{1 tsp} salt'),
      '{2 tbsp} vegetable or canola oil'),
    o('stir through', o('simmer until thick and deep brown red, 10–15 min', o('fry 20 sec', o('sauté 1 min', o('fry in the same pan until soft, 3 min, scrape up the browned bits', '{2 tbsp} butter', '{2 small onion|small onions} (or {1 large|large}), finely diced'),
      '{1.5 tbsp} garlic, finely grated', '{1 tbsp} ginger, finely grated'), '{1.5 tsp} garam masala', '{1.5 tsp} ground cumin', '{1 tsp} turmeric powder', '{1 tsp} ground coriander'),
      '{14 oz} ({400 g}) tomato puree (tomato sauce/passata)', '{1 tsp} Kashmiri chili (optional)', '{1 tsp} ground red chili powder, to taste', '{1 tsp} salt'),
      '{1.25 cup|cups} heavy or thickened cream (or evaporated milk)', '{1 tsp} brown sugar'),
    '{0.25 cup|cups} water, if needed'), '{4 tbsp} fresh cilantro')},
'garlic-ginger-chicken-mushroom-stir-fry': {group: 'Chicken', tree:
  o('serve over rice, sprinkle on top', o('toss until glossy, 1 min',
    o('sear over high, 2 min per side, set aside', o('toss, sit 10 min', '{1 lb} chicken breast, thinly sliced', '{1 tbsp} cornstarch', '{1 tbsp} soy sauce'), '{1 tbsp} neutral oil'),
    o('stir 30 sec', o('brown, 5 min', '{1 tbsp} neutral oil', '{8 oz} mushrooms, sliced'), '{4 garlic clove|garlic cloves}, minced', '{1 tbsp} grated ginger', '{3 green onion|green onions}, sliced, white parts', '{0.25 tsp} red pepper flakes (optional)'),
    o('whisk', '{3 tbsp} soy sauce', '{1 tbsp} cornstarch', '{2 tbsp} oyster sauce', '{1 tbsp} honey or brown sugar', '{1 tbsp} rice vinegar', '{1 tsp} toasted sesame oil', '{0.33333 cup|cups} water')),
    '{2 cup|cups} cooked rice', 'Green onion tops', 'Sesame seeds')},
'chicken-mushroom-stroganoff': {group: 'Chicken', tree:
  o('serve over the noodles with herbs', o('toss', o('cook, drain', '{8 oz} wide egg noodles'), '{1 tbsp} butter'),
    o('stir in off the heat, don’t boil', o('simmer 5 min',
      o('stir 1 min', o('stir 30 sec', o('cook until golden, 7 min', '{2 tbsp} butter', '{8 oz} mushrooms, sliced', '{1 onion|onions}, diced'), '{3 garlic clove|garlic cloves}, minced'), '{1 tbsp} flour'),
      '{1.25 cup|cups} chicken broth', '{1 tbsp} Worcestershire sauce', '{1 tsp} Dijon mustard',
      o('brown, 6 min, set aside', '{1 lb} chicken breast, bite-size pieces', '{0.5 tsp} salt', '{0.25 tsp} black pepper', '{0.25 tsp} smoked paprika', '{1 tbsp} olive oil')),
      '{0.5 cup|cups} sour cream, room temperature (or Greek yogurt)', '{0.5 tsp} salt', '{0.25 tsp} black pepper', '{0.25 tsp} smoked paprika'), '{2 tbsp} parsley or dill')},
'fish-sauce-caramel-chicken-thighs': {group: 'Chicken', tree:
  o('top', o('squeeze in, adjust', o('simmer uncovered until sticky, 15 min', o('color 2 min, stir to coat',
    o('toss, sit 10 min', '{1.25 lb} boneless skinless chicken thighs, large bite-size pieces', '{1 tbsp} fish sauce', '{0.5 tsp} black pepper'),
    o('cook 30 sec', o('melt over medium, 2 min', '{3 tbsp} brown sugar', '{1 tbsp} neutral oil'), '{1 shallot|shallots}, sliced', '{4 garlic clove|garlic cloves}, minced', '{1 tbsp} minced ginger', '{0.5 tsp} red pepper flakes or sliced chili')),
    '{0.33333 cup|cups} water', '{2 tbsp} fish sauce'), '{0.5 lime|limes}'), '{2 green onion|green onions}', '{2 tbsp} cilantro')},
'pan-seared-garlic-herb-chicken-thighs': {group: 'Chicken', tree:
  o('rest 5 min, slice', o('turn in the glaze, 1 min', o('low heat, 30 sec', o('flip, medium, to at least 165°F, 6 min', o('sear smooth side down over medium-high, 6 min',
    o('pat dry, rub', '{1.25 lb} boneless skinless chicken thighs', '{0.75 tsp} salt', '{0.5 tsp} black pepper', '{0.5 tsp} garlic powder', '{0.5 tsp} paprika', '{0.5 tsp} dried thyme or Italian seasoning'), '{1 tbsp} olive oil')),
    '{1 tbsp} butter', '{2 garlic clove|garlic cloves}, minced'), '{1 tbsp} honey (optional)', '{2 tbsp} lemon juice or chicken broth'))},
'blackened-chicken-thighs-alfredo': {group: 'Chicken', tree:
  o('slice the chicken, put it all together', 
    o('flip, medium, to at least 165°F, 5 min, rest', o('sear over medium-high, 5 min', o('pat dry, press on both sides', '{1 lb} boneless skinless chicken thighs', '{2 tsp} smoked paprika', '{1 tsp} garlic powder', '{1 tsp} onion powder', '{0.5 tsp} dried thyme', '{0.5 tsp} dried oregano', '{0.5 tsp} cayenne', '{0.5 tsp} brown sugar', '{0.75 tsp} salt', '{0.5 tsp} black pepper'), '{1 tbsp} olive oil')),
    o('toss, loosen with pasta water', o('boil until al dente, broccoli in for the last 3 min, save {1 cup|cups} pasta water', '{8 oz} fettuccine', '{1 tbsp} salt, for the water', '{1 small head|small heads} broccoli (about {2 cup|cups} florets)'),
      o('stir in on low by the handful, don’t boil', o('simmer gently, 4 min', o('cook over medium-low, 30 sec', '{3 tbsp} butter', '{3 garlic clove|garlic cloves}, minced'), '{1 cup|cups} heavy cream'), '{0.75 cup|cups} grated parmesan')),
    '{2 tbsp} parsley', 'Extra parmesan')},
'garlic-noodles': {group: 'Noodles', tree:
  o('toss hard over high until creamy, 30 sec', o('cook in unsalted water, save some of it', '{250 g} ({0.5 lb}) dry spaghetti, or {150 g} ({0.33333 lb}) fresh egg noodles'),
    o('stir to combine', o('cook 2 min, don’t brown', o('melt over medium', '{2 tbsp} butter'), '{12 garlic clove|garlic cloves}, minced'), '{1 tbsp} oyster sauce', '{2 tsp} soy sauce or Maggi seasoning', '{2 tsp} fish sauce'),
    '{30 g} ({1 oz}) grated Parmesan or Pecorino', 'Scallions, thinly sliced (optional)')},
'lemon-garlic-salmon-orzo-asparagus': {group: 'Salmon', first: 'Preheat the oven to 400°F', tree:
  o('salmon on orzo, pan juices over, finish with herbs and lemon',
    o('roast until it flakes, 12 min', o('toss on a sheet pan', '{1 lb} asparagus, woody ends snapped off', '{2 tbsp} olive oil', 'Pinch of salt (the whole dish uses {1.5 tsp})'),
      o('season, spoon the butter over, put mid-pan', '{2 salmon fillet|salmon fillets} (about 6 oz each)', 'Salt and {0.5 tsp} black pepper', o('mix', '{2 tbsp} butter, melted', '{2 garlic clove|garlic cloves}, minced', '{1 lemon|lemons}, zest, plus juice of half', '{1 tsp} dried oregano or Italian seasoning'))),
    o('stir in off the heat, salt to taste', o('simmer uncovered, stirring often, 12 min', o('toast 2 min', o('warm 30 sec', '{1 tbsp} olive oil', '{2 garlic clove|garlic cloves}, minced'), '{1 cup|cups} orzo'), '{2.25 cup|cups} chicken broth'),
      '{1 tbsp} butter', '{0.33333 cup|cups} grated parmesan', '{1 lemon|lemons}, zest and juice', '{2 cup|cups} baby spinach (optional)'),
    '{2 tbsp} parsley or dill', 'Leftover lemon half, for slices and squeezing')},
'instant-pot-cilantro-lime-jasmine-rice': {group: 'Sides', tree:
  o('fold in, taste', o('fluff', o('Pressure Cook on High 4 min, wait 10 min, then vent', o('rinse, shake off water', '{1.5 cup|cups} jasmine rice'), '{1.5 cup|cups} water or chicken broth', '{1 tbsp} butter or olive oil', '{0.75 tsp} salt')), '{1 lime|limes}, zest and juice', '{0.33333 cup|cups} cilantro, chopped')},
'crispy-smashed-butter-gold-potatoes': {group: 'Sides', tree:
  o('finish, serve right away', o('flip, cook 4 min', o('crisp over medium-high without moving, 5 min', o('press to 1/2 inch', o('boil from cold until tender, 18 min, drain, steam-dry 3 min', '{1 lb} butter gold potatoes (halve any bigger than a golf ball)', '{1 tbsp} salt, for the water')), '{3 tbsp} olive oil'), '{1 tbsp} butter', '{0.5 tsp} garlic powder'), '{0.5 tsp} flaky or kosher salt', '{0.25 tsp} black pepper', '{1 tbsp} parsley or chives')},
'melting-cabbage-smashed-potatoes-dinner': {group: 'Full dinners', first: 'Preheat the oven to 350°F', tree:
  o('plate, spoon sauce over both, top', o('pour sauce over, bake until tender, 50–60 min', o('sear over medium, 2–3 min per side, pack into dish', '{0.5 medium green cabbage|medium green cabbages}, in 4 wedges per half', '{1 tbsp} olive oil'),
      o('simmer until slightly thick, 4 min', o('scrape up the browned bits', o('cook 1 min', '{1.5 tbsp} unsalted butter', '{1 small shallot|small shallots}, minced', '{3 garlic clove|garlic cloves}, minced'), '{0.5 cup|cups} low-sodium chicken broth'), '{1 cup|cups} heavy cream', '{0.5 cup|cups} grated parmesan', '{1 tbsp} chili oil', '{0.5 tsp} dried oregano', '{0.25 tsp} salt', '{0.25 tsp} black pepper')),
    o('season', o('flip, cook 4 min', o('crisp without moving, 5 min', o('boil 25 min, drain, steam-dry 3 min, press to 1/2 inch', '{1 lb} butter gold potatoes', '{1 tbsp} salt, for the water'), '{3 tbsp} olive oil'), '{1 tbsp} butter', '{0.5 tsp} garlic powder'), '{0.5 tsp} flaky salt', '{0.25 tsp} black pepper'),
    '{2 tbsp} parsley', 'Extra parmesan')},
};
