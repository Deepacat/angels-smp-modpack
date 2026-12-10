ServerEvents.recipes(e => {
    // Items fully removed in config/reliable_remover/backpacks.json

    /* Base backpack */
    e.remove({ id: 'sophisticatedbackpacks:backpack' })
    e.shaped(Item.of('sophisticatedbackpacks:backpack', 1), [
        'ABA',
        'ACA',
        'BBB'
    ], {
        "A": Ingredient.of('#c:plates/iron'),
        "B": Item.of('minecraft:leather'),
        "C": Item.of('hbm:crate_iron')
    }).id(`kubejs:sophisticatedbackpacks/shaped/backpack`)

    /* Iron backpack */
    e.remove({ id: 'sophisticatedbackpacks:backpack_tier_upgrade_grouped_/iron_backpack/0' })
    e.remove({ id: 'sophisticatedbackpacks:backpack_tier_upgrade_grouped_/iron_backpack_from_copper/0' })
    // Iron backpack from steel
    e.custom({
        "type": "sophisticatedbackpacks:backpack_upgrade", "category": "misc",
        "pattern": [
            "AAA",
            "ABA",
            "ACA"
        ],
        "key": {
            "A": { "tag": "c:plates/steel" },
            "B": { "item": "sophisticatedbackpacks:backpack" },
            "C": { "tag": "c:storage_blocks/steel" }
        },
        "result": { "id": "sophisticatedbackpacks:iron_backpack", "count": 1 }
    }).id(`kubejs:sophisticatedbackpacks/backpack_upgrade/iron_backpack_from_steel`)
    // Iron backpack from diamond
    e.custom({
        "type": "sophisticatedbackpacks:backpack_upgrade", "category": "misc",
        "pattern": [
            "AAA",
            "ABA",
            "ACA"
        ],
        "key": {
            "A": { "tag": "c:gems/diamond" },
            "B": { "item": "sophisticatedbackpacks:backpack" },
            "C": { "tag": "c:storage_blocks/diamond" }
        },
        "result": { "id": "sophisticatedbackpacks:iron_backpack", "count": 1 }
    }).id(`kubejs:sophisticatedbackpacks/backpack_upgrade/iron_backpack_from_diamond`)

    /* Diamond backpack */
    // Diamond backpack from desh
    e.custom({
        "type": "sophisticatedbackpacks:backpack_upgrade", "category": "misc",
        "pattern": [
            "AAA",
            "ABA",
            "AAA"
        ],
        "key": {
            "A": { "tag": "c:plates/desh" },
            "B": { "item": "sophisticatedbackpacks:iron_backpack" }
        },
        "result": { "id": "sophisticatedbackpacks:diamond_backpack", "count": 1 }
    }).id(`kubejs:sophisticatedbackpacks/backpack_upgrade/diamond_backpack_from_desh`)
    // Diamond backpack from pastel bedrock dust
    e.custom({
        "type": "sophisticatedbackpacks:backpack_upgrade", "category": "misc",
        "pattern": [
            "AAA",
            "ABA",
            "ACA"
        ],
        "key": {
            "A": { "item": "pastel:bedrock_dust" },
            "B": { "item": "sophisticatedbackpacks:iron_backpack" },
            "C": { "item": "pastel:bedrock_dust_block" }
        },
        "result": { "id": "sophisticatedbackpacks:diamond_backpack", "count": 1 }
    }).id(`kubejs:sophisticatedbackpacks/backpack_upgrade/diamond_backpack_from_bedrock_dust`)
    // Diamond backpack from thaumaturge void metal
    e.custom({
        "type": "sophisticatedbackpacks:backpack_upgrade", "category": "misc",
        "pattern": [
            "AAA",
            "ABA",
            "AAA"
        ],
        "key": {
            "A": { "tag": "c:plates/void_metal" },
            "B": { "item": "sophisticatedbackpacks:iron_backpack" }
        },
        "result": { "id": "sophisticatedbackpacks:diamond_backpack", "count": 1 }
    }).id(`kubejs:sophisticatedbackpacks/backpack_upgrade/diamond_backpack_from_voidmetal`)
    
})
