// ServerEvents.recipes(e => {
//     // meteor charm curio
//     e.shapeless('ntmadditions:meteor_charm_curio', [Item.of('hbm:meteor_charm'), Item.of('hbm:circuit_analog')])
//         .id(`kubejs:ntmadditions/shapeless/meteor_charm_curio`)
//     e.shapeless('hbm:meteor_charm', [Item.of('ntmadditions:meteor_charm_curio')])
//         .id(`kubejs:ntmadditions/shapeless/meteor_charm_reverse`)
//     e.shaped(Item.of('ntmadditions:meteor_ward', 1), [
//         'ABA',
//         'ACA',
//         'AAA'
//     ], {
//         "A": Ingredient.of("#c:ingots/steel"),
//         "B": Item.of("hbm:meteor_charm"),
//         "C": Item.of("hbm:circuit_analog")
//     }).id(`kubejs:ntmadditions/shaped/meteor_ward`)

//     // protection charm curio
//     e.shapeless('ntmadditions:protection_charm_curio', [Item.of('hbm:protection_charm'), Item.of('hbm:circuit_analog')])
//         .id(`kubejs:ntmadditions/shapeless/protection_charm_curio`)
//     e.shapeless('hbm:protection_charm', [Item.of('ntmadditions:protection_charm_curio')])
//         .id(`kubejs:ntmadditions/shapeless/protection_charm_reverse`)
//     e.shaped(Item.of('ntmadditions:protection_ward', 1), [
//         'ABA',
//         'ACA',
//         'AAA'
//     ], {
//         "A": Ingredient.of("#c:ingots/steel"),
//         "B": Item.of("hbm:protection_charm"),
//         "C": Item.of("hbm:circuit_analog")
//     }).id(`kubejs:ntmadditions/shaped/protection_ward`)

//     // fluid proxy
//     e.shaped(Item.of('ntmadditions:fluid_proxy', 2), [
//         'AAA',
//         'ABA',
//         'ACA'
//     ], {
//         "A": Ingredient.of("#c:ingots/steel"),
//         "B": Item.of("hbm:motor"),
//         "C": Item.of("hbm:fluid_duct_neo")
//     }).id(`kubejs:ntmadditions/shaped/fluid_proxy`)

// })
