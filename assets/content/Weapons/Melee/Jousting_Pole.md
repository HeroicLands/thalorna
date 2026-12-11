---
shortcode: jpole
name: {full: Jousting Pole}
type: weapongear
description: "Blunted tournament pole breaks cleanly; knight's horsemanship-testing reach."
tags: []
data:
  kind: weapon
  icon: sohl-none-icon-cavalry
  category: polearm
  weight: 6
  value: 40
  durability: 8
  craft: {skill: wood, secondary: []}
  templatePriority: 0
  packFolder: weapons
sohl:
  weaponType: Polearm
  system:
    heftBase: 16
    strikeModes:
      - shortcode: crush
        type: melee
        name: Crush
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 2, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 3
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: true
          long: true
          onlyInClose: false
          shieldMod: 0
          slow: true
          thrust: false
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 8
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: shaft
        type: melee
        name: Shaft
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 1, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 3
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: true
          long: true
          onlyInClose: false
          shieldMod: 0
          slow: false
          thrust: false
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: true
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 8
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
      - shortcode: halfswordshaft
        type: melee
        name: Half-Sword Shaft
        assocSkillCode: melee
        minParts: 2
        attack: {spread: 6, modifier: 0}
        impactBase: {numDice: 1, die: 6, modifier: 0, aspect: blunt}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 3
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: true
          long: true
          onlyInClose: false
          shieldMod: 0
          slow: true
          thrust: false
          swung: false
          halfSword: true
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 8
        defense: {block: {modifier: 0}, counterstrike: {modifier: 0}}
---

A blunted tournament pole with a rondel and coronel rest, the jousting pole is couched for the charge in a controlled arena contest. It breaks cleanly on impact, reducing harm while testing the rider's aim and horsemanship. Knights favor such poles in sanctioned tournaments to display skill without risking lethal wounds.
