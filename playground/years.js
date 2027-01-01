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
