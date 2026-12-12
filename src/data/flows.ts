/**
 * Mission flow beats. Each list is a short, public-guide summary of what
 * happens in the mission. The mission page adds the start point and a save
 * reminder around these beats, so the list never invents a route.
 */
export const missionFlows: Record<number, string[]> = {
  // Chapter 1 — Just Like Paradise
  1: [
    'Lucia meets her prison counselor during intake.',
    'Follow the dialogue prompts. There is no combat or loot here.',
  ],
  2: [
    'Collect Donnie’s plane packages.',
    'Rescue Donnie from the Kingfishers.',
    'Gang operations appear on the map after this mission.',
  ],
  3: ['Buy the long gun at Chuck’s Tackle & Shot in Key Lento.'],
  4: ['Take the damaged Ganado to Coastal Auto Care in Key Lento.'],
  5: ['Collect Brian’s rent.', 'Move the lab product into storage.'],
  6: ['Drive to Hamlet with Cal.', 'Steal the red Phoenix from the impound lot.'],
  7: ['Collect Brian’s rent from Mandy at her house.'],
  8: [
    'Chase the realtor to the port with Brian and Cal.',
    'Choose whether to kill or spare Arnold.',
    'The mission ends at Brian’s pool party.',
  ],
  9: [
    'Dive the wreck and search it with the metal detector.',
    'Choose whether to harpoon the shark and save Dobbs.',
  ],
  10: ['Rearrange the furniture with Cal.', 'Play the two video games he asks for.'],
  11: [
    'Do the five optional errands before you leave.',
    'Drive Lucia from Hamlet Prison to the Rusty Anchor.',
  ],
  12: ['Take Lucia to the Fleeca Bank in Key Lento.', 'Open the joint account.'],
  13: [
    'Recover Donnie’s lost cocaine package.',
    'Deliver it to Donnie’s trailer.',
    'Choose whether to sell it to Donnie or Brian.',
  ],
  14: ['Run the smuggling job from Brian’s marina with Lucia.'],
  15: [
    'Escort the seaplane job with Donnie.',
    'Fight off the bikers.',
    'Sell any drugs to Donnie before this mission.',
  ],
  16: [
    'Jet ski with Mattia and Kat.',
    'Join them at Nine1Nine.',
    'Hold hands with Lucia for a relationship gain.',
  ],
  17: [
    'Visit the Kingfishers camp with Brian.',
    'Handle the chase that follows.',
    'Tell Lucia Brian’s news in the optional dialogue.',
  ],
  18: [
    'Pack Donnie’s belongings.',
    'Dispose of Donnie’s car and take the H&L .38 from the trunk.',
  ],
  19: [
    'Spend the day with Cal and Lucia.',
    'Save and bank up to $5,000 before Tourist Trap.',
  ],
  20: [
    'Pick up Mattia’s bag from the Visitor Center locker.',
    'Escape the trap. This wipes your pocket cash and Jason’s house.',
  ],
  21: [
    'Grab Jason’s belongings from the house.',
    'Reach Andy for the jacket.',
    'Leave the police search area unseen.',
  ],
  22: ['Find Jason in room 203.', 'Escape the hospital with him.'],

  // Chapter 2 — Paradise Lost
  23: ['Read the statue’s note.', 'Check the hard drive in the motel bag.'],
  24: [
    'Chase the stolen ambulance.',
    'Destroy it, then lose the police.',
    'Take the remaining medication before you destroy it.',
  ],
  25: [
    'Buy the eight groceries at the Alpha store across from the motel.',
    'Pay off Linda’s collateral early if you want the necklace back.',
  ],
  26: ['Get the painkillers for Jason with Vicki at the motel.'],
  27: ['Deliver the tracker-free car to Moses at his garage.'],
  28: ['Steal the Canis Crawler from the Trader’s Union lot.'],
  29: ['Go with Dunk to the meeting.', 'Take the stronger painkillers.'],
  30: ['Rob the three shops in a row.'],
  31: [
    'Buy coffee and plan the next money move with Lucia.',
    'Free switching unlocks here: hold Right on the D-pad, then press R1 or RB.',
  ],
  32: ['Meet Vicki at Delights Cabaret.', 'Rob her boss.'],
  33: [
    'Take the Moreland 850 shotgun from the bed.',
    'Pack and leave the Starlet Motel for Vice City.',
  ],

  // Chapter 3 — Tits, Ass, Drug Money
  34: [
    'Meet Dre’Quan at Jack of Hearts.',
    'Move into Bayside Apartments.',
    'Do Vanessa’s laptop puzzle while the apartment is yours.',
  ],
  35: [
    'Collect the product from Tyrone.',
    'Deliver it to the buyers.',
    'Choose pure or cut drugs before you go.',
  ],
  36: ['Dine with Brian and Lori.', 'Steal the port container car.'],
  37: [
    'Take the statue to the antiques dealer in Capri.',
    'Choose whether to give Halifax the statue, then whether to trust him.',
  ],
  38: ['Stake out the house with Mia.', 'Clear the house in Hamlet.'],
  39: ['Help Mia with the real estate deal at her office.'],
  40: ['Meet Tyrone at his apartment and hear him out about work.'],
  41: [
    'Search for Charles for Tyrone.',
    'Interrupt once to protect your criminal profile. Charles cannot be saved.',
  ],
  42: [
    'Steal the Schafter V12 in Salton.',
    'Deliver it to Leonida Auto World.',
    'Take the silenced K17 and flash grenades from the nearby car trunk.',
  ],
  43: ['Watch the Real Dimez set at Jack of Hearts.'],
  44: ['Drive Boobie to his appointments around the city.'],
  45: ['Meet Raul at the Waxman Island garage.', 'Drive him where he needs to go.'],
  46: ['Return to the apartment and catch the two thieves.'],
  47: [
    'Pick Lucia with Raul or Jason with Karim.',
    'Deal with the Guardia Brothers.',
  ],
  48: ['Raid the three Fleeca banks with Raul’s crew.'],
  49: [
    'Lift the Granforma Zorrusso from Hathaway Apartments.',
    'Hand it to Randy to unlock the Key Cloner.',
  ],
  50: ['Walk the bank and use Focus to mark its security.'],
  51: ['Collect Nicole in Waning Sands.', 'Deliver her to Raul’s planning room.'],
  52: ['Meet Dre’Quan at Jack of Hearts.', 'Help him move against DWNPLY.'],
  53: [
    'Load the weapon crates at the airfield.',
    'Move every crate to safety. The count feeds the heist.',
  ],
  54: [
    'Follow Andrea into the warehouse.',
    'Capture Monty.',
    'Decide how far to push him, and take his 1992 Pistol.',
  ],
  55: [
    'Steal the practice safe from the Peacock Estates mansion.',
    'Use it to learn the vault minigame.',
    'Avoid the Pool Boy role if you want to keep the relationship.',
  ],
  56: ['Help film the Real Dimez video in Crosstown.'],
  57: [
    'Collect the delivery from Venture Apartments.',
    'Take the red bag in the first room for $3,500.',
  ],
  58: [
    'Plant charges on all three cell towers.',
    'Blow all three for the full payout.',
  ],
  59: [
    'Finish the prep missions and the vault practice first.',
    'Raid Sinfrontera National Bank with Raul’s crew.',
    'Keep the timer clean to save Nicole.',
  ],

  // Chapter 4 — Vice City, Baby
  60: ['Leave Bayside Apartments.', 'Check into room 701 at the Y Hotel.'],
  61: ['Follow the phone prompts around Lucia’s home in the flashback.'],
  62: ['Pick one of five cars for Jason at Status Auto Imports.', 'Pick one for Lucia.'],
  63: ['Meet Abe Gonzalez at his Downtown office.'],
  64: ['Drive Andrés to Megamundo.', 'Work his bodyguard detail.'],
  65: ['Take the hard drive from Big House Storage.', 'Deliver it to Raul.'],
  66: ['Help Dre’Quan shoot the Real Dimez promo photos in Tequesta.'],
  67: ['Find Nate at the gym.', 'Work out with him.', 'Choose whether to take steroids.'],
  68: ['Meet the club promoter with Dre’Quan on Washington Island.'],
  69: ['Meet Nate at Muscle Sands.', 'Accompany him to his deal.'],
  70: ['Help Cisco collect the payment at Ajax Gym.'],
  71: ['Help Andrea photograph the target at the Velvet Palm Motel.'],
  72: ['Work the baggage shift with Omar.', 'Scout the airport while you are there.'],
  73: ['Escort Andrés to The Vault.', 'Keep him safe inside.'],
  74: ['Copy the files from the Starfish Island mansion with Dre’Quan.'],
  75: [
    'Finish the Bad Driver job before you start.',
    'Help Kordell’s crew while Jason gathers intel.',
  ],
  76: ['Search the quarry for Rafa with Andrés.'],
  77: [
    'Prepare Club VYB for the Real Dimez show.',
    'Make the lobby and VIP table calls. They change the pay.',
  ],
  78: ['Use the drone to follow Nate and Cisco from the parking garage.'],
  79: ['Deliver the food to the TSS office.', 'Complete the marked task inside.'],
  80: ['Go with Kordell to the warehouse.', 'Win the ring fight.'],
  81: ['Drive the catering truck to the Rockridge drop-off.'],
  82: [
    'Join Raul and Kordell’s crew at VCIA.',
    'Choose whether to shoot or spare Omar.',
    'The mission closes Kordell’s gym area.',
  ],
  83: [
    'Save before you pick up the Y Hotel note.',
    'Pick up the note.',
    'Head to the marina. Free roam closes until Operation Savage Glory.',
  ],
  84: [
    'Visit the marked Southside locations.',
    'Collect the listed items.',
    'Shooting Mattia has no lasting effect.',
  ],

  // Chapter 5 — Top of the World, Ma
  85: ['Scout the Coast Guard base.', 'Get the helicopter.'],
  86: ['Meet Giorgio at Pegassi Residences.', 'Prep the next job.'],
  87: [
    'Decide whether to help Mattia.',
    'If you do, make the hospital run before the timer ends.',
  ],
  88: ['Sneak aboard the cruise ship.', 'Take Rocco to the helicopter.'],
  89: [
    'Recover the shipment from the cargo ship.',
    'Finish the job at the Coast Guard base.',
    'Free roam returns after this mission.',
  ],
  90: [
    'Meet Abe at his Downtown office.',
    'Fight through the marked objectives.',
    'Choose whether to shoot Méndez or take the deal.',
  ],
  91: [
    'Assault Giorgio’s penthouse with Jason and Lucia.',
    'Make the final call: Swim for It or No Surrender.',
    'Some routes add Defend Jason or Stay Down.',
  ],
}
