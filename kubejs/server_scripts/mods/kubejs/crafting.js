ServerEvents.recipes(e => {
    e.shaped("kubejs:owie", [
        " A ",
        " B "
    ], {
        "A": "farmersdelight:skillet",
        "B": "kubejs:deepa_mochi"
    }).id('kubejs:crafting/owie')

    e.shapeless("kubejs:repair_scrap", [Ingredient.of("#wover:tools/hammers"), Ingredient.of("#c:enchantables")])
        .keepIngredient(Ingredient.of("#wover:tools/hammers"))
        .id('kubejs:crafting/repair_scrap')
})
