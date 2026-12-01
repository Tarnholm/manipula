// DisableSkirmisherWedge (Mod Info → Globals): a unit with skirmish mode
// (a missile weapon that is not a precursor) never gets wedge as formation2,
// not even from its specialty.

import { compute } from "./compute";

const BASE_SPEC = { "Attack mdf": 1, "Charge mdf": 1, "Defence mdf": 1, "Morale mdf": 1, "Recr cost mdf": 1, "Unit size mdf": 1 };

function project({ flag, weapon = "Javelin", noPrec = "", precOverride, specWedge = true, cultWedge = false } = {}) {
  return {
    modInfo: { platform: "RR" },
    globals: { MenPerUnit: 40, GlobalUnitSizeMdf: 1, CostPerMan: 10, GlobalRecrCostMdf: 1, GlobalUpkCostMdf: 1,
               UpkeepToCostRatio: 0.5, ManMass: 1, UnitCharge: 4, DisableSkirmisherWedge: flag },
    factions: [],
    units: [{ kind: "unit", row: 1, name: "Rider", Category: "Mounted", Specialty: "S", Weapon: weapon,
              Quality: "Q", Culture: "C", ...(precOverride ? { "Precursor Override": precOverride } : {}) }],
    armour: [],
    coreData: {
      categories: [{ "Category Type": "Mounted" }],
      specialties: [{ "Specialty Type": "S", ...BASE_SPEC, "no precursor": noPrec,
                      ...(specWedge ? { "special ability": "wedge" } : {}) }],
      qualityClasses: [{ "Quality Class": "Q" }],
      cultures: [{ Culture: "C", "Wedge min class": cultWedge ? "Q" : "" }],
      weapons: [
        { "Weapon Type": "Javelin", Attack: 8, Charge: 9, Range: 60 },
        { "Weapon Type": "Lance", Attack: 9, Charge: 8 },
      ],
    },
  };
}
const f2 = (opts) => compute(project(opts))[0]["formation2"];

describe("DisableSkirmisherWedge", () => {
  test("off (blank / 0): a skirmisher keeps wedge", () => {
    expect(f2({ noPrec: "Y" })).toBe("wedge");
    expect(f2({ flag: 0, noPrec: "Y" })).toBe("wedge");
  });
  test("on: a non-precursor missile unit loses wedge, even a specialty wedge", () => {
    expect(f2({ flag: 1, noPrec: "Y" })).toBeUndefined();
    expect(f2({ flag: "Y", noPrec: "Y" })).toBeUndefined();
    expect(f2({ flag: 1, precOverride: "off" })).toBeUndefined();
  });
  test("on: precursor javelins keep wedge (no skirmish mode)", () => {
    expect(f2({ flag: 1 })).toBe("wedge");
    expect(f2({ flag: 1, noPrec: "Y", precOverride: "on" })).toBe("wedge");
  });
  test("on: melee units keep wedge", () => {
    expect(f2({ flag: 1, weapon: "Lance" })).toBe("wedge");
  });
});
