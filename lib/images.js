// All photography is hotlinked from Unsplash (Unsplash License). Swap ids here.
const photo = (id, alt) => ({
  src: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=2000`,
  alt,
});

export const img = {
  hero: photo("1517836357463-d25dfeac3438", "Athlete setting up to lift a barbell"),
  barbell: photo("1517838277536-f5f99be501cd", "Man holding a black barbell"),
  shirtless: photo("1605296867304-46d5465a13f1", "Shirtless man lifting a barbell in a gym"),
  dumbbell: photo("1581009146145-b5ef050c2e1e", "Man carrying a black dumbbell"),
  womanLift: photo("1574680096145-d05b474e2155", "Woman lifting a barbell"),
  womanWeights: photo("1541534741688-6078c6bfb5c5", "Woman doing weight training"),
  womanBar: photo("1722925541142-5db2668ca492", "Woman lifting a barbell in a gym"),
  coachDumbbell: photo("1583454110551-21f2fa2afe61", "Man in a grey shirt holding a black dumbbell"),
  monochrome: photo("1526506118085-60ce8714f8c5", "Black and white photo of a man working out"),
  hoodie: photo("1577221084712-45b0445d2b00", "Athlete in a grey hoodie"),
  ropes: photo("1758875569612-94d5e0f1a35f", "Man and woman training with battle ropes indoors"),
  ropeWoman: photo("1548690312-e3b507d8c110", "Woman holding a black battle rope"),
  squat: photo("1772450014551-3dae12d905ef", "Man performing a dumbbell squat"),
  interiorDark: photo("1778828494354-9b717d36dc99", "Dark gym interior with weight machines"),
  interiorFull: photo("1689877020200-403d8542d95d", "Gym floor filled with machines and weights"),
  gloves: photo("1549719386-74dfcbf7dbed", "Pair of black boxing gloves"),
  ringGloves: photo("1788445701100-f78832ced90a", "Boxing gloves hanging on ring ropes"),
  sparring: photo("1509563268479-0f004cf3f58b", "Two boxers sparring in a ring"),
  ring: photo("1575747515871-2e323827539e", "Empty boxing ring"),
  ringFight: photo("1546711076-85a7923432ab", "Two men inside a boxing ring"),
  boxers: photo("1495555687398-3f50d6e79e1e", "Two people boxing"),
  redGloves: photo("1615117972428-28de67cda58e", "Man wearing black and red boxing gloves"),
  striker: photo("1681203888755-bd61fe3558eb", "Shirtless fighter wearing boxing gloves"),
  martial: photo("1767971162450-9477017b2cb1", "Two fighters competing in a martial arts match"),
  cage: photo("1680022702604-292f21514497", "Two men standing inside a fight cage"),
  grapple: photo("1619369232549-2deddaf62454", "Athlete down on a wrestling ring canvas"),
};
