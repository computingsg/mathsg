// A year has its own places, palette, landscape and signature movement.
// The order of the five stops matches the existing mission IDs.
export const years={
 p1:['Rainbow Fair','Cake Walk|Teddy Town|Rainbow Run|Toy Castle|Pinwheel Park','Bring the fair to life!',0x57215e,0x9c2665,0xffda5a,0xed87aa,0xffcfaa,0xffedf8,0xf56691,0xffebba,0x74ccbc,0xbff6b6,0xffefd4],
 p2:['Wildwood River','Toadstool|Tree Fort|Toucan Rock|Orchid Grove|Bamboo Falls','Follow the river through the forest!',0x153e38,0x136147,0xffdb66,0x0a5553,0x2baf77,0xacffb1,0x705535,0xb29555,0x539828,0x9ad945,0xc3df6e],
 p3:['Coral Kingdom','Pearl Cove|Reef Ridge|Sub Station|Turtle Bay|Jelly Garden','Dive in and light the reef!',0x152961,0x235299,0x65f5eb,0x142575,0x079fd0,0x94f9ff,0x4056a0,0x8f90de,0x5acbbe,0x8ce5e6,0xffdfa4],
 p4:['Lionlight Bay','Hawker Quay|Lantern Lane|Sky Gardens|Heartland Hill|Flyer Pier','Help Leo wake all five beacons.',0x102f49,0x006d63,0xffcf53,0x0665ad,0x1fcfcc,0xaafdf3,0xd59a61,0xffda87,0x80c941,0xb4e356,0xffde98],
 p5:['Sunstone Sands','Cactus Camp|Sun Temple|Pyramid Pass|Spice Market|Time Tower','Trace the lost desert trail!',0x53263d,0x9a4028,0xffdb78,0xbc5036,0xffb951,0xffeeab,0xa54932,0xe78646,0xf7ad53,0xffd07e,0xffe4a7],
 p6:['Aurora Peaks','Ice Camp|Frost Pines|Crystal Keep|Penguin Point|Polar Station','Guide the expedition across the ice!',0x1c3266,0x355582,0xadffca,0x283480,0x38bac8,0xc0fff6,0x508ad0,0x82dffd,0xb8f4ff,0xf4ffff,0xd9f5ff],
 s1:['Cloudbreak Isles','Wind Farm|Sky Port|Airship Dock|Star Watch|Wing Gate','Chart a course above the clouds.',0x3d316e,0x574890,0xffdf81,0x7661c4,0xf6bad9,0xfff6ec,0x997796,0xd7a8ab,0x9ed8bd,0xd1efae,0xffedcf],
 s2:['Neon Circuit','Data Core|Power Grid|Bot Works|Signal Spire|Pulse Loop','Connect five nodes to power the city.',0x101639,0x414391,0x52fbe2,0x070d31,0x213376,0x34faff,0x121c43,0x06f5e3,0x283363,0x4553a5,0x2f4474],
 s3:['Orbit Frontier','Launchpad|Moon Base|Ring Planet|Deep Space|Solar Array','Complete the deep space mission.',0x211637,0x61369b,0xffb777,0x090c28,0x503586,0xd5abff,0x544776,0x9283b8,0x8c83ae,0xb4add3,0xd9cfe5]
};
for(const [id,[name,stops,quest,...palette]] of Object.entries(years)){
 const [ink,accent,gold,low,high,glint,rock,rim,turf,grass,path]=palette;
 years[id]={id,name,places:stops.split('|'),quest,ink,accent,gold,low,high,glint,rock,rim,turf,grass,path,index:Object.keys(years).indexOf(id)}
}
export const hex=n=>'#'+n.toString(16).padStart(6,'0');

// The number of lights to add is always within the ten spaces on the beach.
export const challenges={
 p1:[
  ['The cake needs 8 lights. It has 3. Add the rest.',5],['Teddy has 3 red lights and 4 yellow ones. How many in all?',7],['Light each end of the rainbow. How many lights?',2],['Six castle lamps are on. Two go out. How many are still on?',4],['The pinwheel lights go 2, 4, 6, … What comes next?',8]],
 p2:[
  ['Light 3 mushrooms with 2 lamps each. How many lamps?',6],['The fort has 15 lamps. Seven are lit. How many are off?',8],['Share 18 lights equally among 3 birds. How many each?',6],['Each of 4 flowers needs 2 lights. How many in all?',8],['The river lights go 20, 15, 10, … What comes next?',5]],
 p3:[
  ['Three shells need 4 lights each. Six are lit. How many more?',6],['Share 24 lights equally among 3 reefs. How many each?',8],['A quarter of 32 submarine lights are on. How many are on?',8],['Three turtles share 27 lamps equally. How many each?',9],['A third of 12 jellyfish glow. How many glow?',4]],
 p4:[
  ['Three stalls need 4 lamps each. Six are up. Add the rest.',6],['Set one lamp every 2 m along a 12 m lane, including both ends.',7],['One quarter of 32 flowers need lights. How many?',8],['Three blocks share 27 lamps equally. How many per block?',9],['A third of 12 cabins are lit. How many are lit?',4]],
 p5:[
  ['A fifth of 35 camp lights are on. How many are on?',7],['The temple uses 25% of 36 lamps. How many is that?',9],['Four steps have 2, 4, 6 and 8 lamps. What is the average?',5],['Each market lamp costs $1.50. How many can $12 buy?',8],['The tower flashes every 15 seconds. How many flashes in 2 minutes, starting at 15 seconds?',8]],
 p6:[
  ['Red and blue lamps are in the ratio 2 to 3. There are 15 lamps. How many are red?',6],['A sled covers 24 km in 3 hours at a steady speed. How many km in an hour?',8],['After 20% of the lights go out, 8 remain lit. How many were lit at first?',10],['Three penguins have 21 fish. The first two have 5 and 7. How many does the third have?',9],['The dish turns 45° each time. How many turns make a full circle?',8]],
 s1:[
  ['A turbine makes 36 full turns in 6 seconds at a steady rate. How many per second?',6],['On a map, 1 cm represents 3 km. How many cm represent 24 km?',8],['An airship rises from −3 m to 6 m relative to the dock. How many metres does it rise?',9],['Two stars lie at 3 and 10 on a number line. How far apart are they?',7],['The gate turns through 3 equal angles totalling 30°. How many degrees each?',10]],
 s2:[
  ['A core draws 3x + 4 watts. It draws 25 watts. Find x.',7],['A square has 3 lamps along each edge, including both corners. How many distinct lamps?',8],['Two identical bots build 12 nodes in 3 minutes. How many does one build in 4 minutes at that rate?',8],['A cable rises 6 m over a horizontal distance of 8 m. Find its length in metres.',10],['A circle has a circumference of 12π cm. Find the radius in cm.',6]],
 s3:[
  ['A rocket’s height is 12t − 2t² metres. At what positive time t does it return to ground level?',6],['A base uses 2³ units of power. How many units is that?',8],['A planet travels 90° in 2 hours at constant angular speed. How many hours per orbit?',8],['Find the positive solution of x² + 2x = 35.',5],['A 12 m panel tilts 30° above horizontal. How many metres higher is one end?',6]]
};
