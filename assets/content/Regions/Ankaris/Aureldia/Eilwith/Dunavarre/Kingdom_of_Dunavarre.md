---
shortcode: kingdmdnvr
name: {full: Kingdom of Dúnavarre, demonym: Dúnavarran}
type: affiliation
subType: polity
description: "Island kingdom of Eilwìth ruled directly by a synod of Thordimalon mages. It is unique on Ankaris as the only polity where the Arcane Order holds direct political power."
data:
  lang: aelw
  templatePriority: null
  epithet: null
  symbol: null
  governance:
    model: oligarchy
    summary: >-
      A synod of Thordimalon mages governing directly: the crown was set aside, and the Synod sets policy, judges, commands and answers to nobody outside its own closed session.
    ranks:
      - level: 0
        title: Outcast
        description: >-
          Placed under interdict by the Synod: unlicensed, unemployable and barred from every court and market in the realm.
      - level: 1
        title: Unfree
        description: >-
          Bound in service or debt, and answerable through a master rather than at the Synod's courts.
      - level: 2
        title: Subject
        description: >-
          Free at law, taxed, protected and governed, and with no voice whatever in how.
      - level: 3
        title: Freeman of a Chartered Town
        description: >-
          Enrolled in a town holding a Synod charter, with its markets, its courts and its guild rights.
      - level: 4
        title: "Noble"
        description: >-
          Permitted to practice an art the Synod regulates (physic, letters, minor sorcery) under its inspection.
      - level: 5
        title: Synod Member
        description: >-
          Admitted to the Synod's instruction, sworn to its discipline and beginning to be trusted with its business.
    offices:
      Prime Marendos:
        description: >-
          Presiding mage of the Synod and the realm's head of state, chosen by the Elder Marendos from among themselves. Held by a Synod Member.
        heldBy: 5
      Captain-General:
        description: >-
          Commander of the realm's forces, serving the Synod that appoints him and never himself a mage. Held by a Freeman of a Chartered Town or above, never a mage.
        heldBy: 3
      Justiciar:
        description: >-
          Chief of the realm's courts, applying a law the Synod writes and may revise at will. Held by a Noble or a Synod Member.
        heldBy: 4
      Bursar:
        description: >-
          Keeper of the realm's revenue and of the Synod's own considerable endowment. Held by a Synod Member.
        heldBy: 5
      Warden of the Ports:
        description: >-
          Officer of the harbors, their customs, and the licensing of what may enter the realm. Held by a Freeman of a Chartered Town or above.
        heldBy: 3
      Archivist:
        description: >-
          Keeper of the Synod's records and, it is widely believed, of a great deal that is not written down. Held by a Synod Member.
        heldBy: 5
      Ambassador:
        description: >-
          Envoy to a foreign court, invariably a mage, and invariably assumed to be more than an envoy. Held by a Noble or a Synod Member.
        heldBy: 4
  seat: ravenmoor
  population: {actual: 75000}
  territorial_population: {actual: 75000}
  settlements:
    - settlement: Reideil
      shortcode: reideil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 620}
      market: local
      notes: "Nook Valley. An estate village on the valley road up the Rei, whose steward sends its wool and hides down to Reimauth for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Brindeil
      shortcode: brindeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 700}
      market: local
      notes: "Hill Valley. A grain estate of the coastal plain, administered for the Synod by an appointed steward who answers to the Bursar for its dues."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Hùshmauth"
      shortcode: hushmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 380}
      market: local
      notes: "Silent Mouth. A fishing village on an anchorage between two moor headlands, which salts its catch for the ships out of Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: Threnbek
      shortcode: threnbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 240}
      market: local
      notes: "Lament Stream. An estate in a valley the Order took from the Seilvri, whose steward holds the Seilvri who came out under the Order's terms as unfree tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: Thornhollow
      shortcode: thornhollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 310}
      market: local
      notes: "Thorn Hollow. A western estate at the forest edge, whose charcoal-burners and swineherds trade with the Seilvri and are hanged for it when the Order learns of it."
      lat: null
      long: null
      tributeTo: null
    - settlement: Kaerford
      shortcode: kaerford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 260}
      market: local
      notes: "Fort Ford. A western estate along Seirasto's northern edge, which the Durrask have raided since the Order hanged their raiders by the road."
      lat: null
      long: null
      tributeTo: null
    - settlement: Taalhaa
      shortcode: taalhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 560}
      market: local
      notes: "Tall River-Meadow. A pasture and ploughland estate on the plain inland of the headlands, whose tenants work the demesne for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Foròstsleid"
      shortcode: forostsleid
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 480}
      market: local
      notes: "Forest Valley-Floor. A pasture and ploughland estate on the plain behind the harbors, whose mill grinds for the estate's tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: Fiildhaa
      shortcode: fiildhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 640}
      market: local
      notes: "Field River-Meadow. A pasture and ploughland estate of the coastal plain, whose steward is appointed by the Synod and not chosen by the tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sàndlevels"
      shortcode: sandlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 660}
      market: local
      notes: "Sand Levels. An estate village of the coastal plain, which pays its dues to the Synod through its steward."
      lat: null
      long: null
      tributeTo: null
    - settlement: Rokhaa
      shortcode: rokhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 540}
      market: local
      notes: "Rock River-Meadow. An estate village a short ride from the coast road, whose steward keeps the estate's rolls for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sònford"
      shortcode: sonford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 640}
      market: local
      notes: "Sun Ford. A grain estate on the plain inland of the headlands, whose tenants keep the estate's hedges and drains."
      lat: null
      long: null
      tributeTo: null
    - settlement: Aisford
      shortcode: aisford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Ice Ford. A grain estate on the plain behind the harbors, whose fields run to the estate's boundary stones."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Wìndhollow"
      shortcode: windhollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 460}
      market: local
      notes: "Wind Hollow. A manorial estate between the coast road and the river, whose tenants take the harvest to the steward's barn."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dùnford"
      shortcode: dunford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 640}
      market: local
      notes: "Dun Ford. A mixed estate between the coast road and the river, which lies a short ride from the coast road."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Bùrdbek"
      shortcode: burdbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 560}
      market: local
      notes: "Bird Stream. A manorial estate on the plain behind the harbors, whose harvest is counted at the steward's hall."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dòstwater"
      shortcode: dostwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 800}
      market: local
      notes: "Dust Water. A barley and oat estate of the coastal plain, whose tenants pay their rent in coin and in kind."
      lat: null
      long: null
      tributeTo: null
    - settlement: Iistlevels
      shortcode: iistlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "East Levels. A manorial estate on the plain inland of the headlands, whose steward answers to the Bursar for its dues."
      lat: null
      long: null
      tributeTo: null
    - settlement: Peilbek
      shortcode: peilbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 700}
      market: local
      notes: "Pale Stream. An estate village between the coast road and the river, whose tenants hold their land of the Synod and of no lord."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Fìshdeil"
      shortcode: fishdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 500}
      market: local
      notes: "Fish Valley. A pasture and ploughland estate between the coast road and the river, which pays its dues to the Synod through its steward."
      lat: null
      long: null
      tributeTo: null
    - settlement: Waidhaa
      shortcode: waidhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 790}
      market: local
      notes: "Wide River-Meadow. A mixed estate on the plain behind the harbors, which lies a short ride from the coast road."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Mòdplein"
      shortcode: modplein
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Mud Plain. An estate village on the plain inland of the headlands, whose tenants work the demesne for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Keivdeil
      shortcode: keivdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "Cave Valley. A mixed estate on the plain inland of the headlands, whose tenants keep the estate's hedges and drains."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Reivònveil"
      shortcode: reivonveil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "Raven Vale. An estate village on the plain behind the harbors, whose tenants take the harvest to the steward's barn."
      lat: null
      long: null
      tributeTo: null
    - settlement: Nordlevels
      shortcode: nordlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 660}
      market: local
      notes: "North Levels. A pasture and ploughland estate a short ride from the coast road, whose steward is appointed by the Synod and not chosen by the tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: Yeloveil
      shortcode: yeloveil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Yellow Vale. A barley and oat estate a short ride from the coast road, whose tenants hold their land of the Synod and of no lord."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ruutlevels
      shortcode: ruutlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 730}
      market: local
      notes: "Root Levels. A barley and oat estate between the coast road and the river, whose steward answers to the Bursar for its dues."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ashplein
      shortcode: ashplein
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 740}
      market: local
      notes: "Ash Plain. A barley and oat estate of the plain, whose fields run to the estate's boundary stones."
      lat: null
      long: null
      tributeTo: null
    - settlement: Koldveil
      shortcode: koldveil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 660}
      market: local
      notes: "Cold Vale. A mixed estate of the coastal plain, whose mill grinds for the estate's tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: Rokdeil
      shortcode: rokdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 690}
      market: local
      notes: "Rock Valley. A grain estate a short ride from the coast road, whose tenants pay their rent in coin and in kind."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dùnbek"
      shortcode: dunbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "Dun Stream. A manorial estate a short ride from the coast road, whose steward keeps the estate's rolls for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Iistwater
      shortcode: iistwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 760}
      market: local
      notes: "East Water. A barley and oat estate on the plain inland of the headlands, whose harvest is counted at the steward's hall."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Fìshlevels"
      shortcode: fishlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 690}
      market: local
      notes: "Fish Levels. A barley and oat estate on the plain behind the harbors, which lies a short ride from the coast road."
      lat: null
      long: null
      tributeTo: null
    - settlement: Peilplein
      shortcode: peilplein
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 790}
      market: local
      notes: "Pale Plain. A mixed estate a short ride from the coast road, which pays its dues to the Synod through its steward."
      lat: null
      long: null
      tributeTo: null
    - settlement: Muungeit
      shortcode: muungeit
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: palisade
      stronghold: fort
      holder: affiliation-justbladeordr
      population: {actual: 64}
      market: subsistence
      notes: "Moon Gate. A road-fort of the Order of the Just Blade, where its knights watch the road toward Teilvari."
      lat: null
      long: null
      tributeTo: kelivren
    - settlement: Koldburi
      shortcode: koldburi
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: palisade
      stronghold: fort
      holder: affiliation-justbladeordr
      population: {actual: 120}
      market: subsistence
      notes: "Cold Burg. A fort of the Order of the Just Blade on the western road, from which the Order keeps the western roads."
      lat: null
      long: null
      tributeTo: kelivren
    - settlement: Keivwater
      shortcode: keivwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "Cave Water. An estate of hides and wool in the valley of the Rei, whose tenants shear for the Synod's clip."
      lat: null
      long: null
      tributeTo: null
    - settlement: Fiildford
      shortcode: fiildford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 710}
      market: local
      notes: "Field Ford. An estate village between the river and the western hills, whose steward holds the estate for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Yelohaa
      shortcode: yelohaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 770}
      market: local
      notes: "Yellow River-Meadow. A wool estate above Reimauth, whose flocks graze the valley's upper slopes."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Mòdwater"
      shortcode: modwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 670}
      market: local
      notes: "Mud Water. A mixed estate between the river and the western hills, which sends its hides down the valley by cart."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Hùshford"
      shortcode: hushford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 730}
      market: local
      notes: "Silent Ford. A wool estate between the river and the western hills, whose flocks graze the valley's upper slopes."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dòstford"
      shortcode: dostford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 640}
      market: local
      notes: "Dust Ford. A valley estate of pasture and ploughland, whose tenants shear for the Synod's clip."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sònhaa"
      shortcode: sonhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 740}
      market: local
      notes: "Sun River-Meadow. A mixed estate in the valley of the Rei, which sends its hides down the valley by cart."
      lat: null
      long: null
      tributeTo: null
    - settlement: Waidford
      shortcode: waidford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 580}
      market: local
      notes: "Wide Ford. A wool estate in the valley of the Rei, whose steward holds the estate for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Taalsleid
      shortcode: taalsleid
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Tall Valley-Floor. A river-valley estate between the river and the western hills, whose tenants keep the estate's hedges and drains."
      lat: null
      long: null
      tributeTo: null
    - settlement: Muunwater
      shortcode: muunwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 520}
      market: local
      notes: "Moon Water. An estate village above Reimauth, whose tenants pay their rent in coin and in kind."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Wìndbek"
      shortcode: windbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "Wind Stream. An estate of hides and wool between the river and the western hills, whose flocks graze the valley's upper slopes."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Reivònford"
      shortcode: reivonford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 480}
      market: local
      notes: "Raven Ford. An estate of hides and wool on the valley road up the Rei, whose tenants shear for the Synod's clip."
      lat: null
      long: null
      tributeTo: null
    - settlement: Aisbek
      shortcode: aisbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 670}
      market: local
      notes: "Ice Stream. An estate village in the valley of the Rei, whose fields run to the estate's boundary stones."
      lat: null
      long: null
      tributeTo: null
    - settlement: Reihollow
      shortcode: reihollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 790}
      market: local
      notes: "Nook Hollow. A river-valley estate on the valley road up the Rei, whose steward is appointed by the Synod and not chosen by the tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sàndford"
      shortcode: sandford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 510}
      market: local
      notes: "Sand Ford. A river-valley estate above Reimauth, whose tenants take the harvest to the steward's barn."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Ashwùd"
      shortcode: ashwud
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 790}
      market: local
      notes: "Ash Wood. A river-valley estate in the valley of the Rei, whose steward holds the estate for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Nordwater
      shortcode: nordwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "North Water. A wool estate on the valley road up the Rei, whose mill grinds for the estate's tenants."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Foròstdeil"
      shortcode: forostdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 400}
      market: local
      notes: "Forest Valley. An estate of hides and wool above Reimauth, which sends its hides down the valley by cart."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ruutdeil
      shortcode: ruutdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 790}
      market: local
      notes: "Root Valley. A mixed estate above Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Bùrdford"
      shortcode: burdford
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 560}
      market: local
      notes: "Bird Ford. A mixed estate on the valley road up the Rei."
      lat: null
      long: null
      tributeTo: null
    - settlement: Thornhaa
      shortcode: thornhaa
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "Thorn River-Meadow. A wool estate above Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: Peilwater
      shortcode: peilwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 700}
      market: local
      notes: "Pale Water. A river-valley estate between the river and the western hills."
      lat: null
      long: null
      tributeTo: null
    - settlement: Iistdeil
      shortcode: iistdeil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 760}
      market: local
      notes: "East Valley. A river-valley estate above Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Fìshsleid"
      shortcode: fishsleid
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 710}
      market: local
      notes: "Fish Valley-Floor. An estate village in the valley of the Rei."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Bùrdmauth"
      shortcode: burdmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 770}
      market: local
      notes: "Bird Mouth. An anchorage village at the foot of the headland moors, whose steward sells its salt-fish through Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sàndmuur"
      shortcode: sandmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "Sand Heath. A harbor village at the foot of the headland moors, whose boats work the water between the headlands."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Reivònmauth"
      shortcode: reivonmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 320}
      market: local
      notes: "Raven Mouth. A harbor village on an anchorage between two moor headlands, whose boats land their catch at Reimauth's quays."
      lat: null
      long: null
      tributeTo: null
    - settlement: Koldmuur
      shortcode: koldmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 780}
      market: local
      notes: "Cold Heath. A harbor village under the moor headlands, which holds its anchorage for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sònmauth"
      shortcode: sonmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "Sun Mouth. A harbor village on the open coast between two harbors, which holds its anchorage for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Fiildmauth
      shortcode: fiildmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 500}
      market: local
      notes: "Field Mouth. A fishing village on the open coast between two harbors, whose steward sells its salt-fish through Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dùnmuur"
      shortcode: dunmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Dun Heath. An anchorage village on the open coast between two harbors, whose boats work the water between the headlands."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Hùshmuur"
      shortcode: hushmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 670}
      market: local
      notes: "Silent Heath. An anchorage village in a sheltered anchorage of the coast, whose boats land their catch at Reimauth's quays."
      lat: null
      long: null
      tributeTo: null
    - settlement: Keivmauth
      shortcode: keivmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 500}
      market: local
      notes: "Cave Mouth. An anchorage village under the moor headlands, whose boats work the water between the headlands."
      lat: null
      long: null
      tributeTo: null
    - settlement: Waidmauth
      shortcode: waidmauth
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Wide Mouth. A fishing village under the moor headlands, whose steward sells its salt-fish through Reimauth."
      lat: null
      long: null
      tributeTo: null
    - settlement: Yelowater
      shortcode: yelowater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "Yellow Water. A harbor village in a sheltered anchorage of the coast, which holds its anchorage for the Synod."
      lat: null
      long: null
      tributeTo: null
    - settlement: Taalwater
      shortcode: taalwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 660}
      market: local
      notes: "Tall Water. A fishing village in a sheltered anchorage of the coast, whose boats land their catch at Reimauth's quays."
      lat: null
      long: null
      tributeTo: null
    - settlement: Rokwater
      shortcode: rokwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 560}
      market: local
      notes: "Rock Water. An anchorage village on an anchorage between two moor headlands."
      lat: null
      long: null
      tributeTo: null
    - settlement: Nordbek
      shortcode: nordbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 650}
      market: local
      notes: "North Stream. A fishing village at the foot of the headland moors."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Foròstlevels"
      shortcode: forostlevels
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 520}
      market: local
      notes: "Forest Levels. An anchorage village on the open coast between two harbors."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Wìndwater"
      shortcode: windwater
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 700}
      market: local
      notes: "Wind Water. An anchorage village in a sheltered anchorage of the coast."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Dòstwold"
      shortcode: dostwold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 290}
      market: local
      notes: "Dust Upland. A western estate on the western hills below the forest, whose charcoal-burners and swineherds work the forest edge."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ruutsleid
      shortcode: ruutsleid
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 700}
      market: local
      notes: "Root Valley-Floor. An estate above the old forest edge, whose tenants trade with the forest against the Order's orders."
      lat: null
      long: null
      tributeTo: null
    - settlement: Muunveil
      shortcode: muunveil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 760}
      market: local
      notes: "Moon Vale. A frontier estate at the edge of the forest, which sends carters and hired hands to the Order's road each summer."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ashmuur
      shortcode: ashmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 710}
      market: local
      notes: "Ash Heath. A valley estate at the edge of the forest, which the Order's patrols watch from the road."
      lat: null
      long: null
      tributeTo: null
    - settlement: Thornveil
      shortcode: thornveil
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 360}
      market: local
      notes: "Thorn Vale. A valley estate in a valley the Order took from the Seilvri, whose charcoal-burners and swineherds work the forest edge."
      lat: null
      long: null
      tributeTo: null
    - settlement: Aishollow
      shortcode: aishollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 740}
      market: local
      notes: "Ice Hollow. A frontier estate on the road the Order cut toward Teilvari, which sends carters and hired hands to the Order's road each summer."
      lat: null
      long: null
      tributeTo: null
    - settlement: Reifold
      shortcode: reifold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 680}
      market: local
      notes: "Nook Pen. An estate on the western hills below the forest, whose tenants trade with the forest against the Order's orders."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Mòdfold"
      shortcode: modfold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 530}
      market: local
      notes: "Mud Pen. An estate at the edge of the forest, which the Order's patrols watch from the road."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Aiòrnbek"
      shortcode: aiornbek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 640}
      market: local
      notes: "Iron Stream. A valley estate on the western hills below the forest, which sends carters and hired hands to the Order's road each summer."
      lat: null
      long: null
      tributeTo: null
    - settlement: Haiburi
      shortcode: haiburi
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "High Burg. A western estate at the edge of the forest, which the Order's patrols watch from the road."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Aiòrnmarch"
      shortcode: aiornmarch
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 710}
      market: local
      notes: "Iron Border. A valley estate above the old forest edge, whose tenants trade with the forest against the Order's orders."
      lat: null
      long: null
      tributeTo: null
    - settlement: Haibek
      shortcode: haibek
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 730}
      market: local
      notes: "High Stream. A western estate above the old forest edge, whose charcoal-burners and swineherds work the forest edge."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Aiòrnmuur"
      shortcode: aiornmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 720}
      market: local
      notes: "Iron Heath. An estate on the road the Order cut toward Teilvari."
      lat: null
      long: null
      tributeTo: null
    - settlement: Haisleid
      shortcode: haisleid
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 340}
      market: local
      notes: "High Valley-Floor. A valley estate on the road the Order cut toward Teilvari."
      lat: null
      long: null
      tributeTo: null
    - settlement: Sunnermuur
      shortcode: sunnermuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 800}
      market: local
      notes: "Sun-Warmed Heath. A hill estate behind the plain, whose tenants burn charcoal and keep swine on the wooded hills."
      lat: null
      long: null
      tributeTo: null
    - settlement: Sunnerhollow
      shortcode: sunnerhollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 710}
      market: local
      notes: "Sun-Warmed Hollow. A hill estate on the wooded hills west of the plain, whose swineherds drive their herds into the wood in autumn."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sunnerwùd"
      shortcode: sunnerwud
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 670}
      market: local
      notes: "Sun-Warmed Wood. An estate where the wooded ground begins to rise, whose steward answers to the Bursar for its charcoal."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Kaerwùd"
      shortcode: kaerwud
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 610}
      market: local
      notes: "Fort Wood. A woodland estate behind the plain, whose steward counts the charcoal for the Synod's Bursar."
      lat: null
      long: null
      tributeTo: null
    - settlement: Kaerhollow
      shortcode: kaerhollow
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 670}
      market: local
      notes: "Fort Hollow. An estate on the wooded hills west of the plain, whose tenants burn charcoal and keep swine on the wooded hills."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Aiòrnfold"
      shortcode: aiornfold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 290}
      market: local
      notes: "Iron Pen. A hill estate where the wooded ground begins to rise, whose steward counts the charcoal for the Synod's Bursar."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Sònwold"
      shortcode: sonwold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 620}
      market: local
      notes: "Sun Upland. An estate behind the plain, whose swineherds drive their herds into the wood in autumn."
      lat: null
      long: null
      tributeTo: null
    - settlement: "Thornwùd"
      shortcode: thornwud
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: village
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 330}
      market: local
      notes: "Thorn Wood. A woodland estate on the wooded hills west of the plain, whose steward answers to the Bursar for its charcoal."
      lat: null
      long: null
      tributeTo: null
    - settlement: Ruutfold
      shortcode: ruutfold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 56}
      market: subsistence
      notes: "Root Pen. A hamlet of shepherds on the open moor above the headlands, whose wool goes down to Reimauth with the estates' clip."
      lat: null
      long: null
      tributeTo: forostsleid
    - settlement: Muunmuur
      shortcode: muunmuur
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 130}
      market: subsistence
      notes: "Moon Heath. A hamlet of the moor country behind the coast, whose shepherds bring the wool down to the estates' stewards."
      lat: null
      long: null
      tributeTo: iistwater
    - settlement: Taalfold
      shortcode: taalfold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 140}
      market: subsistence
      notes: "Tall Pen. A shepherds' hamlet on the headland moors, whose flocks supply the estates' wool."
      lat: null
      long: null
      tributeTo: aisford
    - settlement: "Wìndfold"
      shortcode: windfold
      polity: affiliation-kingdmdnvr
      location: place-dunavarre
      type: hamlet
      fortification: none
      stronghold: null
      holder: affiliation-dunavarsynod
      population: {actual: 140}
      market: subsistence
      notes: "Wind Pen. A hamlet of the moor country behind the coast, whose shepherds work the moor for a steward's estate."
      lat: null
      long: null
      tributeTo: peilplein
  economy: [affiliation-danvar, affiliation-tevran, lore-vylrncrncy]
  lore: [humanflk]
  parents: []
  relations:
    arldnpnthn: aligned
    ordoarcanis: aligned
    kngdmlvndr: aligned
    kngdmldrth: rival
    repblcndrth: unaligned
    tantsouempr: unaligned
    vylarinmpr: unaligned
    saelvri: nemesis
    durrask: nemesis
  packFolder: eilwith
sohl: {system: {commonSkills: [aelwthlng, elvndrlng]}}
---

## Overview

Dúnavarre is the most powerful and diplomatically active kingdom on [[place-eilwith|Eilwìth]], occupying the southeastern coast of the island where the best natural harbors face the open sea toward [[place-elavendre|Élavendre]] and the mainland beyond. Where other Eilwìthan polities look inward, to the mysteries of the great central lake or the feudal quarrels of the lowlands, Dúnavarre looks outward, maintaining trade and diplomatic ties with the [[affiliation-kngdmlvndr|Kingdom of Élavendre]], the [[affiliation-kngdmprvnz|Kingdom of Provénzia]], and even the courts of the [[affiliation-vylarinmpr|Vilérian Empire]]. The kingdom holds the land of [[place-dunavarre|Dúnavarre]].

## Government

Dúnavarre is unique in the [[place-ankrscntnnt|Ankaris Continent]] (and possibly in the known world) as a kingdom ruled directly by a synod of mages belonging to the [[affiliation-ordoarcanis|Thordimalon]]. Where elsewhere the Arcane Order operates through influence, court intrigue, and institutional leverage, in Dúnavarre the mages simply govern. The [[affiliation-dunavarsynod|Synod]] sets policy, administers justice, directs diplomacy, and commands the kingdom's military forces through appointed officers.

How the Arcane Order came to rule Dúnavarre outright is a matter of historical debate. The kingdom's own chronicles present it as a natural evolution: over three reigns, mage-advisors gradually assuming the responsibilities that incompetent kings could not handle, until the crown became ceremonial and was eventually set aside altogether. The last king, [Yenral]{.name data-type="being/npc"}, was set aside about 410 AF ([[lore-dunavarresynod|the Mages Take Dúnavarre]]). Critics (particularly in the [[affiliation-kngdmldrth|Kingdom of Aldorath]] and the [[affiliation-repblcndrth|Republic of Ondareth]]) tell a darker story of magical coercion and political manipulation.

The Synod's rule gives Dúnavarre a character unlike any other Eilwìthan polity: orderly, learned, and efficient, but also secretive, paternalistic, and intolerant of dissent. The mages govern well by most material measures: Dúnavarre's roads are maintained, its laws enforced, its commerce thriving. But the Synod's decisions are made behind closed doors, and ordinary citizens have no voice in them.

## Officers of the Realm

The Synod governs through officers it appoints, and every one of them answers to the closed session at [[place-ravenmoor|Reivònmuur]]. Its Prime is the realm's head of state:

Prime Marendos
: [[being-velisndorrvl|Velisande Orravel]], who presides in the closed session and speaks for the realm.

Captain-General
: [[being-orvandkthvl|Sir Orvand Kéthavel]], Knight-Marshal of the [[affiliation-justbladeordr|Order of the Just Blade]], who commands the realm's forces in the Synod's service and is not a mage.

Justiciar
: [[being-ardelvornvl|Ardel Voranvel]], a temple judge of [[affiliation-ardavon|Árdavon]], who keeps the realm's courts under a law the Synod writes.

Bursar
: [[being-halvrasenvl|Halvra Senavel]], who keeps the realm's revenue and the Synod's endowment.

Warden of the Ports
: [[being-taliravenvl|Talira Venavel]], who keeps the harbors and the compulsory call at Reivònmuur.

Archivist
: [[being-ithrelildvl|Ithrel Ildavel]], who is also Chancellor of the Synod.

Ambassador
: [[being-arancelavren|Aran Kélavren]], who leads the embassy to the [[affiliation-tantsouempr|Empire of Tantsou]].

## Current Situation {#present}

**The war in the west.** The Order of the Just Blade is winning the Synod's war on the Seilvri, and it is not yet won. Each summer [[being-merraddovvrn|Sir Merrad Dovavren]] cuts the road a few miles deeper into [[place-teilvari|Teilvari]] from the Order's commandery at [[place-kelivren|Kelivren]], and about two thousand Seilvri are left in the forest. The realm honors the Order as its pride and its law on the roads, and on the western estates and in [[place-wraymouth|Reimauth]] many of the same people call the war a murder. The Bursar wants to know how many more summers the road will cost, and the Order wants a final campaign.

**The taken valleys.** The valleys the Order took from the Seilvri are granted to estates, and their stewards hold the Seilvri who came out under the Order's terms as unfree tenants. The tenants of the western estates trade with the forest, and the Order hangs those it catches.

**The Durrask.** [[affiliation-durrask|The Durrask]] of the Thornwold raid the western estates along Seirasto's northern edge as well. The Order hanged five of their raiders at the roadside in the summer, and they have raided the estates twice since.

**Abroad.** The embassy to Tantsou is the Synod's boldest act on the world's stage, and the [[affiliation-umbralcourt|Umbral Court]] takes an interest in it.

## How Influence Really Runs {#influence}

Every officer of the realm answers to the closed session, and a writ under its seal binds each of them. The officers still carry weight that the list of offices does not show. Sir Orvand Kéthavel is no mage and holds no seat. The realm honors his Order for its own sake, and a session that cut its war short would have to face the knights. As Bursar, Halvra Senavel can make each summer's road building cost more than the Synod wants to pay. She cannot end the war herself. Talira Venavel decides which cargo the call at Reivònmuur detains, and a merchant whose relic is released owes the Warden of the Ports a favor. The realm believes that Ithrel Ildavel keeps a great deal that is not written down, and officers who quarrel with the Archivist weigh what he may know.

The Justiciar applies the law as written. The Synod can change it, and a friend among the Synod's mages can press for a change after a subject loses in court.

## Character

Dúnavarre's culture is a blend of Eilwìthan mysticism and Élavendren refinement, filtered through the Arcane Order's scholarly discipline. The kingdom has absorbed considerable cultural influence from [[place-elavendre|Élavendre]] through centuries of close contact, giving its aristocracy a polish that contrasts with the rougher manners of Aldorath's feudal lords or the Peshtar barbarians. Education and literacy are prized. The Synod encourages learning as a matter of policy, and Dúnavarre's schools and libraries are among the finest on the island.

The kingdom is devout in its worship of the [[affiliation-arldnpnthn|Aureldian Pantheon]], with the [[affiliation-ardavon|Faith of Árdavon]] (whose god represents order, justice, and honorable struggle) holding particular prominence, a natural fit for a realm that values structure and discipline above all. The militant [[affiliation-justbladeordr|Order of the Just Blade]], an Árdavonian knightly order, is the kingdom's army and its moral authority. Its Knight-Captains answer to the Synod, and the realm respects them for their own sake. Since about 614 AF the Synod has sent the Order against the [[affiliation-saelvri|Seilvri]] of the western woods ([[lore-saelvricrusade|the Seilvri Crusade]]).

## Relations

Dúnavarre enjoys **very cordial** relations with [[place-elavendre|Élavendre]], with whom it shares cultural roots and active trade. Its traveled and educated people commonly speak [[skill-elvndrlng|Élavendri]] as well as [[skill-aelwthlng|Eilwìthi]], and Élavendri above all at court. Dúnavarre sits on Eilwìth's southeastern coast, whose harbors face Élavendre across some two hundred and fifty sea-miles, and the two are each other's nearest civilized neighbor across that water. The tie is personal as well as commercial: the **Synod** maintains close relations with the Élavendren royal house, and has done for generations, though Élavendre holds the Thordimalon at arm's length. Élavendre **permits** the Arcane Order and **limits its access**: it may keep its houses and teach in the cities (the [[affiliation-univperavel|University of Péravel]] is its largest campus outside the Empire) and it may not reach past them into the tribal lands, the sacred sites or the deep forest, where the [[affiliation-alndnwrdns|Áelendan Wardens]] enforce a boundary the crown declines to move. An Arcane Order-governed kingdom is welcome at [[place-beravel|Péravel]] all the same, because both courts are pragmatic, and perhaps because the Dúnavarren Synod is more flexible and less doctrinaire than the Arcane Order's mainland hierarchy.

Relations with [[affiliation-kngdmldrth|Aldorath]] are competitive: the two realms have long vied for influence over the island's interior, and Aldorath's feudal aristocracy views Dúnavarre's mage-rule with a mix of envy and contempt. The kingdom maintains connections to the [[affiliation-repblcndrth|Republic of Ondareth]] through coastal trade routes.

Dúnavarre has sent an embassy to the [[affiliation-tantsouempr|Empire of Tantsou]] to open relations of its own, bypassing the Vilérian Empire's long-standing monopoly as intermediary for east-west diplomacy. The Synod commissioned the embassy, and Sir [[being-arancelavren|Aran Kélavren]] leads it.

## Notable Institutions

The Synod
: The governing body of Dúnavarre, composed of senior mages of the [[affiliation-ordoarcanis|Thordimalon]]. The Synod functions as both legislature and executive, with individual members overseeing portfolios of governance (diplomacy, defense, commerce, justice).

The Order of the Just Blade
: Dúnavarre's army, a militant knightly order dedicated to the [[affiliation-ardavon|Faith of Árdavon]], whose god represents order and justice. Its Knight-Captains command the kingdom's forces under the Synod's authority.

The Umbral Court
: The Synod's position is that there is no such organization. See [[affiliation-umbralcourt|the Umbral Court]].

## Why the Arcane Order Is Here

The Arcane Order governs no other place on earth, and the usual explanations are Dúnavarren: competent
mage-advisors, incompetent kings, a crown set aside. Those explain the _form_. They do not explain why
the Arcane Order wanted it.

The answer is the rest of Eilwìth. **This is where the Arcane Order can study the fae without constraint.**
In [[place-elavendre|Élavendre]], richer fae country by far, it is permitted and limited, held out of
the sacred sites by Wardens the crown will not overrule. Eilwìth has real fae
sites and nothing of the kind guarding them: the country belongs to scattered tribes with no common
council and no way to compel anyone.

Dúnavarre is the Arcane Order's **laboratory**, and the
Synod governs a kingdom chiefly because governing one is the price of unrestricted access to an island.

The Synod holds that access by an instrument nobody argues with: **every ship crossing between the
mainland and Eilwìth must call first at [[place-ravenmoor|Reivònmuur]]**, inbound and outbound alike, to be inspected. Prohibited cargo is the stated purpose; anything magical is the real one, and is recorded, examined and often detained. No relic has left the island in living memory without the Arcane Order seeing it first.

The Synod also knows exactly how small and provincial Eilwìth is, being the only people on it who
correspond with the mainland as equals, and has never corrected a single neighbor's illusions on the
subject. An incurious island with a frightening reputation is a well-fenced research ground.

## Population and Settlement

Dúnavarre holds about **75,000** people. It is the smallest of Eilwìth's four settled realms, and the one the
other three are careful with. [[affiliation-kngdmldrth|Aldorath]] has nearly three times as many
subjects and still minds Dúnavarren opinion a great deal, because the Synod is the Arcane Order's
**central chantry for the island**, and therefore the body that decides whether a
neighboring court keeps the advisors it cannot govern without.

Sixty-nine thousand of its people live on
**manorial estates** through the coastal plains and the river valleys: demesne
and tenantry in the ordinary way, but administered for the Synod by appointed stewards rather than held
by a landed aristocracy with claims of its own. That is one of the quieter ways mage-rule differs from
the feudal kingdoms across the water, and one of the reasons the Synod's writ runs as evenly as it does.

## Commerce and Currency

Kingdom of Dúnavarre uses the [[lore-vylrncrncy|Vilérian currency]] (Solden / Ardin / Ogdel) as its standard currency, with full access to the paper-scrip system through moneylenders belonging to [[affiliation-danvar|the Danvar]] and chartered under [[affiliation-tevran|the Tevran Maldor]]. Kingdom of Dúnavarre is a post-imperial commonwealth member: it participates fully in the trade and banking infrastructure of the Vilérian system but is not subject to imperial governance or imperial taxation. See [[lore-vylrncrncy|Vilérian Currency]] for the full system.

## History {#history}

The kings of Dúnavarre kept mage advisors as every Eilwìthan court did, and over three reigns the advisors took the treasury, the courts, the harbors and the host. The last king, [Yenral]{.name data-type="being/npc"}, was set aside about 410 AF, and the Synod has governed since ([[lore-dunavarresynod|The Mages Take Dúnavarre]]). It instituted the compulsory call at Reivònmuur in 580, the year the Nordmen took [[place-stormveld|Stormveld]], and declared the Seilvri a danger to the island in about 614. The Order killed several thousand of them in [[place-hushwood|the Hùshwùd]] about 623 and has fought the rest in Teilvari since ([[lore-saelvricrusade|The Seilvri Crusade]]).

## See Also

[[place-eilwith|Eilwìth]]
: The island

[[place-dunavarre|Dúnavarre]]
: The land the kingdom holds

[[affiliation-dunavarsynod|Dúnavarre Synod]]
: The council that governs it

[[affiliation-justbladeordr|Order of the Just Blade]]
: Its army

[[place-elavendre|Élavendre]]
: Nearest mainland region, cultural cousin

[[affiliation-ordoarcanis|Thordimalon]]
: Governing institution

[[affiliation-arldnpnthn|Aureldian Pantheon]]
: State pantheon

[[skill-elvndrlng|Élavendri]]
: Naming conventions

[[affiliation-vylarinmpr|Vilérian Empire]]
: Regular and cordial diplomatic relations
