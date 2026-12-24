---
shortcode: qing
name: {full: Qiang}
type: weapongear
description: "Leaf-shaped slender thrusting spear with silk tassel; versatile reach."
tags: []
data:
  kind: weapon
  icon: icon-polearm
  category: Polearm
  weight: 3.5
  value: 72
  durability: 11
  templatePriority: null
  packFolder: weapons
sohl:
  system:
    heftBase: 12
    strikeModes:
      impale:
        type: melee
        name: Impale
        assocSkillCode: melee
        minParts: 1
        attack: {spread: 8, modifier: 0}
        impactBase: {numDice: 1, die: 8, modifier: 4, aspect: piercing}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 4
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
          thrust: true
          swung: false
          halfSword: false
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 7
        defense: {blockMod: 0, counterstrikeMod: 0}
      shaft:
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
          couched: false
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
        lengthBase: 7
        defense: {blockMod: 0, counterstrikeMod: 0}
      halfswordimpale:
        type: melee
        name: Half-Sword Impale
        assocSkillCode: melee
        minParts: 2
        attack: {spread: 4, modifier: 0}
        impactBase: {numDice: 1, die: 8, modifier: 3, aspect: piercing}
        traits:
          meleeMod: 0
          blockSLMod: 0
          durabilityMod: 0
          cxSLMod: 0
          oppDef: 0
          impTA: 4
          AR: 0
          noAttack: false
          noBlock: false
          entangle: false
          envelop: false
          couched: false
          long: false
          onlyInClose: false
          shieldMod: 0
          slow: false
          thrust: true
          swung: false
          halfSword: true
          bleed: false
          twoHndLen: 0
          shaft: false
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 7
        defense: {blockMod: 0, counterstrikeMod: 0}
      halfswordshaft:
        type: melee
        name: Half-Sword Shaft
        assocSkillCode: melee
        minParts: 2
        attack: {spread: 4, modifier: 0}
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
          couched: false
          long: false
          onlyInClose: false
          shieldMod: 0
          slow: false
          thrust: false
          swung: false
          halfSword: true
          bleed: false
          twoHndLen: 0
          shaft: true
          pommel: false
          noStrMod: false
          halfImpact: false
          lowAim: false
        lengthBase: 7
        defense: {blockMod: 0, counterstrikeMod: 0}
---

The Qiang is a slender thrusting spear with a leaf-shaped blade and a decorative tassel, and it gives its wielder reach and flexibility. The silk wrapping and the tassel keep blood from fouling the grip. In melee, the wielder uses the tassel to signal and distract.
