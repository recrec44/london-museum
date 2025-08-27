// London Museum Directory - Interactive Functionality

console.log('Script.js loaded successfully!');

// Function to enhance museum data with default values for missing fields
function enhanceMuseumData(museum) {
    return {
        ...museum,
        // Enhanced CSV data fields with defaults
        nearestTube: museum.nearestTube || 'Check museum website',
        parking: museum.parking || 'Limited street parking',
        closedDays: museum.closedDays || 'Christmas Day',
        visitDuration: museum.visitDuration || '1-2 hours',
        peakTimes: museum.peakTimes || 'Weekends and school holidays',
        annualVisitors: museum.annualVisitors || 'Not specified',
        currentExhibitions: museum.currentExhibitions || 'Check museum website for current exhibitions',
        permanentHighlights: museum.permanentHighlights || 'Check museum website for highlights',
        childPrice: museum.childPrice || museum.price || 'Check museum website',
        seniorPrice: museum.seniorPrice || museum.price || 'Check museum website',
        familyPrice: museum.familyPrice || 'Check museum website',
        wheelchairAccess: museum.wheelchairAccess !== undefined ? museum.wheelchairAccess : true,
        hearingLoop: museum.hearingLoop !== undefined ? museum.hearingLoop : false,
        toilets: museum.toilets !== undefined ? museum.toilets : true,
        cafe: museum.cafe !== undefined ? museum.cafe : false,
        giftShop: museum.giftShop !== undefined ? museum.giftShop : false,
        outdoorSpace: museum.outdoorSpace !== undefined ? museum.outdoorSpace : false
    };
}

const museums = [
    {
        name: "British Museum",
        category: "History",
        description: "World-famous museum of human history and culture, housing over 8 million works from all continents.",
        fullDescription: "The British Museum is a world-famous museum of human history and culture, housing over 8 million works from all continents. Founded in 1753, it was the first national public museum in the world. The museum's collection spans over two million years of human history, from prehistoric times to the present day. It houses some of the most important archaeological finds ever discovered, including the Rosetta Stone, the Parthenon Marbles, and the world's largest collection of Egyptian mummies outside of Egypt. The museum's galleries showcase art and artifacts from ancient civilizations including Egypt, Greece, Rome, China, Japan, and the Americas. With free entry and world-class exhibitions, it's a must-visit destination for anyone interested in human history and culture.",
        image: "https://www.artribune.com/wp-content/uploads/2013/11/Exterior-British-Museum-%C2%A9British_Museum.jpg",
        price: "Free",
        location: "Bloomsbury, London",
        rating: 4.8,
        openingHours: "Daily 10:00-17:30",
        website: "https://www.britishmuseum.org/",
        // Enhanced CSV data fields
        nearestTube: "Holborn, Tottenham Court Road",
        parking: "Limited street parking",
        closedDays: "Christmas Day, Boxing Day",
        visitDuration: "2-3 hours",
        peakTimes: "Weekends and school holidays",
        annualVisitors: "6 million+",
        currentExhibitions: "Rotating exhibitions throughout the year",
        permanentHighlights: "Rosetta Stone, Parthenon Marbles, Egyptian mummies",
        childPrice: "Free",
        seniorPrice: "Free",
        familyPrice: "Free",
        wheelchairAccess: true,
        hearingLoop: true,
        toilets: true,
        cafe: true,
        giftShop: true,
        outdoorSpace: true
    },
    {
        name: "Natural History Museum",
        category: "Natural History",
        description: "Famous museum showcasing the natural world with dinosaur skeletons, geological specimens, and interactive exhibits.",
        fullDescription: "The Natural History Museum is one of London's most iconic museums, housed in a magnificent Victorian building designed by Alfred Waterhouse. It showcases the natural world through an incredible collection of over 80 million specimens spanning billions of years of Earth's history. The museum is famous for its dinosaur gallery featuring the massive Diplodocus skeleton, the terrifying T-Rex, and other prehistoric creatures. Other highlights include the stunning Hintze Hall with its blue whale skeleton, the Earth galleries exploring geology and volcanoes, the Wildlife Photographer of the Year exhibition, and the Darwin Centre housing millions of preserved specimens. The museum combines scientific research with public education, making complex natural history accessible to visitors of all ages through interactive exhibits, guided tours, and special events.",
        image: "https://www.nhm.ac.uk/content/dam/nhm-www/business-services/filming/Main-Entrance-2.jpg", // example Wikimedia Commons
        price: "Free",
        location: "South Kensington, London",
        rating: 4.7,
        openingHours: "Daily 10:00-17:50",
        website: "https://www.nhm.ac.uk/",
        // Enhanced CSV data fields
        nearestTube: "South Kensington",
        parking: "Limited street parking",
        closedDays: "Christmas Day",
        visitDuration: "2-4 hours",
        peakTimes: "Weekends and school holidays",
        annualVisitors: "5 million+",
        currentExhibitions: "Wildlife Photographer of the Year, seasonal exhibitions",
        permanentHighlights: "Dinosaur Gallery, Hintze Hall, Earth Galleries",
        childPrice: "Free",
        seniorPrice: "Free",
        familyPrice: "Free",
        wheelchairAccess: true,
        hearingLoop: true,
        toilets: true,
        cafe: true,
        giftShop: true,
        outdoorSpace: true
      },
    {
        name: "Science Museum",
        category: "Science",
        description: "Interactive museum exploring science, technology, engineering, and mathematics through hands-on exhibits.",
        fullDescription: "The Science Museum is one of London's most engaging museums, dedicated to making science accessible and exciting for visitors of all ages. Located in South Kensington, it houses over 300,000 objects including the world's oldest steam locomotive, the first jet engine, and Apollo 10 command module. The museum features interactive galleries covering space exploration, medicine, mathematics, and engineering. Highlights include the Wonderlab interactive gallery, the IMAX cinema, and the Flight gallery showcasing aviation history. The museum regularly hosts special exhibitions, science shows, and family events, making it perfect for both educational visits and family outings. With its hands-on approach to learning, the Science Museum brings complex scientific concepts to life.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYiGlcah6zxvUxaPHYCB_qg87A4KqlMKEnMw&s", // example Wikimedia Commons
        price: "Free",
        location: "South Kensington, London",
        rating: 4.6,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.sciencemuseum.org.uk/",
        // Enhanced CSV data fields
        nearestTube: "South Kensington",
        parking: "Limited street parking",
        closedDays: "Christmas Day",
        visitDuration: "2-3 hours",
        peakTimes: "Weekends and school holidays",
        annualVisitors: "3 million+",
        currentExhibitions: "Rotating science and technology exhibitions",
        permanentHighlights: "Wonderlab, Flight Gallery, IMAX Cinema",
        childPrice: "Free",
        seniorPrice: "Free",
        familyPrice: "Free",
        wheelchairAccess: true,
        hearingLoop: true,
        toilets: true,
        cafe: true,
        giftShop: true,
        outdoorSpace: false
    },
    {
        name: "Victoria and Albert Museum",
        category: "Art",
        description: "World's largest museum of decorative arts and design, housing over 4.5 million objects spanning 5,000 years.",
        fullDescription: "The Victoria and Albert Museum (V&A) is the world's leading museum of art, design, and performance. Founded in 1852, it houses an unparalleled collection of over 4.5 million objects spanning 5,000 years of human creativity. The museum's galleries showcase everything from ancient Chinese ceramics to contemporary fashion, Renaissance sculpture to modern furniture. Highlights include the stunning Cast Courts with their full-size plaster casts of famous monuments, the Fashion Gallery featuring centuries of clothing, and the British Galleries showcasing British design from 1500-1900. The V&A also hosts major temporary exhibitions, has a world-class research library, and offers educational programs for all ages. The museum's beautiful Victorian building and peaceful John Madejski Garden make it a cultural oasis in the heart of London.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkJKxKONHuwE8REP5mDoG1_betxSAtBRfnCA&s", // example Wikimedia Commons image
        price: "Free",
        location: "South Kensington, London",
        rating: 4.5,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.vam.ac.uk/",
        // Enhanced CSV data fields
        nearestTube: "South Kensington",
        parking: "Limited street parking",
        closedDays: "Christmas Day",
        visitDuration: "2-4 hours",
        peakTimes: "Weekends and special exhibitions",
        annualVisitors: "3.5 million+",
        currentExhibitions: "Major temporary exhibitions throughout the year",
        permanentHighlights: "Cast Courts, Fashion Gallery, British Galleries",
        childPrice: "Free",
        seniorPrice: "Free",
        familyPrice: "Free",
        wheelchairAccess: true,
        hearingLoop: true,
        toilets: true,
        cafe: true,
        giftShop: true,
        outdoorSpace: true
    },
    {
        name: "Tate Modern",
        category: "Art",
        description: "Britain's national gallery of modern and contemporary art, housed in a former power station.",
        image: "https://media.cntraveler.com/photos/6123ba8740331fad4595049c/16:9/w_2560%2Cc_limit/Tate%2520Modern_GettyImages-1019773148.jpg", // replace with actual URL from your host/source
        price: "Free",
        location: "Bankside, London",
        rating: 4.4,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.tate.org.uk/visit/tate-modern"
    },
    {
        name: "National Gallery",
        category: "Art",
        description: "UK's national collection of Western European paintings from the 13th to 19th centuries.",
        image: "https://media.timeout.com/images/105628491/image.jpg",
        price: "Free",
        location: "Trafalgar Square, London",
        rating: 4.6,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.nationalgallery.org.uk/"
    },
    {
        name: "Imperial War Museum London",
        category: "History",
        description: "Stories of people's experiences of modern war and conflict from the First World War to today.",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/6b/52/46/ciwm.jpg?w=900&h=500&s=1",
        price: "Free",
        location: "Lambeth Road, London",
        rating: 4.4,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.iwm.org.uk/visits/iwm-london"
    },
    {
        name: "Design Museum",
        category: "Art",
        description: "Museum devoted to contemporary design in every form from architecture and graphics to fashion and industrial design.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4iyJB8Spuk8KM2FUSW5WKdil-jABi_d5J-w&s",
        price: "£16",
        location: "Kensington High Street, London",
        rating: 4.2,
        openingHours: "Daily 10:00-18:00",
        website: "https://designmuseum.org/"
    },
    {
        name: "Horniman Museum and Gardens",
        category: "Natural History",
        description: "Free museum with natural history and anthropology displays, plus beautiful gardens and aquarium.",
        image: "https://thumbs.dreamstime.com/b/architectural-splendour-exterior-horniman-museum-london-uk-jun-gardens-lies-its-distinctive-arts-crafts-style-389141152.jpg",
        price: "Free",
        location: "Forest Hill, London",
        rating: 4.4,
        openingHours: "Daily 10:00-17:30",
        website: "https://www.horniman.ac.uk/"
    },
    {
        name: "London Transport Museum",
        category: "History",
        description: "Museum exploring London's transport history with interactive exhibits and vintage vehicles.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2-TAmwYj6_Uqvsq9wf4F4L_hJLoHtydTTgQ&s",
        price: "£23",
        location: "Covent Garden, London",
        rating: 4.3,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.ltmuseum.co.uk/"
    },
    {
        name: "Museum of London",
        category: "History",
        description: "Documents the history of London from prehistoric times to the present day.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaZHpSy4z03MX5z7m73A9Jx5aC-iV9bk8sEw&s",
        price: "Free",
        location: "London Wall, London",
        rating: 4.3,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.londonmuseum.org.uk/"
    },
    {
        name: "National Maritime Museum",
        category: "History",
        description: "World's largest maritime museum with over 2.5 million items related to seafaring.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS-Yn-vvGD84L9ghRcXEhzrLo0tY2x0Mii-A&s",
        price: "Free",
        location: "Greenwich, London",
        rating: 4.4,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.rmg.co.uk/national-maritime-museum"
    },
    {
        name: "National Portrait Gallery",
        category: "Art",
        description: "Museum showcasing portraits of famous British people throughout history, from kings to modern celebrities.",
        image: "https://media.istockphoto.com/id/1820442934/photo/the-national-gallery-in-trafalgar-square-london-uk.jpg?s=612x612&w=0&k=20&c=l284_VWcQiJ9dyriyavCp9JhpRoTp8zxeAn5PsGOUSQ=",
        price: "Free",
        location: "Trafalgar Square, London",
        rating: 4.3,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.npg.org.uk/"
    },
    {
        name: "Royal Academy of Arts",
        category: "Art",
        description: "Britain's oldest art school and gallery, showcasing contemporary and historical art exhibitions.",
        image: "https://cdn.londonandpartners.com/asset/royal-academy-of-arts_burlington-house-facade-photo-fraser-marr-image-courtesy-of-the-royal-academy-of-arts_696657ccf49edef1a7bd0a5a741b342a.jpg",
        price: "£18",
        location: "Piccadilly, London",
        rating: 4.2,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.royalacademy.org.uk/"
    },
    {
        name: "Saatchi Gallery",
        category: "Art",
        description: "Contemporary art gallery showcasing emerging artists and innovative exhibitions.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzoPk5mRzQ-LXzfO029JfawDUB0bx91CkghQ&s",
        price: "Free",
        location: "Chelsea, London",
        rating: 4.1,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.saatchigallery.com/"
    },
    {
        name: "Museum of London Docklands",
        category: "History",
        description: "Documents the history of London's Docklands area, including the development of the docks and the impact of the shipping industry.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRgK1OvMCdFHDe3RGdTG4ZTu1K-4SSOTYq4g&s",
        price: "Free",
        location: "London Docklands, London",
        rating: 4.3,
        openingHours: "Tue-Sun 10:00-17:00",
        website: "https://www.museumoflondon.org.uk/museum-london-docklands"
    },
    {
        name: "Geffrye Museum",
        category: "History",
        description: "Museum of the home, exploring how homes and gardens have changed from 1600 to the present day.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhRO05d5R27akarksOver1FydaWkIT0V1ViQ&s",
        price: "Free",
        location: "Hoxton, London",
        rating: 4.3,
        openingHours: "Tue-Sun 10:00-17:00",
        website: "https://www.geffrye-museum.org.uk/"
    },
    {
        name: "Garden Museum",
        category: "Art",
        description: "Museum dedicated to the art, history and design of gardens, housed in a converted church.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrEuilQyK06J0ZqfmnTgKV_NOnnznmw9oroLlYDWtAtIX1TPuggG5oWv0jXdYEPdY4l1M&usqp=CAU",
        price: "£12",
        location: "Lambeth Palace Road, London",
        rating: 4.1,
        openingHours: "Daily 10:30-17:00",
        website: "https://gardenmuseum.org.uk/"
    },
    {
        name: "Jewish Museum London",
        category: "History",
        description: "Museum exploring Jewish history, culture and heritage in Britain through art, objects and stories.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVBDP0jyUP7Da7GQ9KO6d4wX1ZtJv7LGyCdw&s",
        price: "£8.50",
        location: "Camden, London",
        rating: 4.2,
        openingHours: "Sun-Thu 10:00-17:00",
        website: "https://jewishmuseum.org.uk/"
    },
    {
        name: "Museum of Brands",
        category: "History",
        description: "Museum showcasing the history of consumer culture through packaging, advertising and branding from Victorian times to today.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8d-b1vtv6kfhIuNZmRtPbiE3rKvUoh9QzzQ&s",
        price: "£9",
        location: "Notting Hill, London",
        rating: 4.0,
        openingHours: "Tue-Sun 10:00-18:00",
        website: "https://www.museumofbrands.com/"
    },
    {
        name: "Cartoon Museum",
        category: "Art",
        description: "Museum dedicated to British cartoons and comic art, showcasing the history and development of the medium.",
        image: "https://c8.alamy.com/comp/E44JY2/the-cartoon-museumlondonuk-E44JY2.jpg",
        price: "£9",
        location: "Bloomsbury, London",
        rating: 4.1,
        openingHours: "Wed-Sun 10:30-17:30",
        website: "https://www.cartoonmuseum.org/"
    },
    {
        name: "Petrie Museum of Egyptian Archaeology",
        category: "History",
        description: "Museum housing one of the world's largest collections of Egyptian and Sudanese archaeology.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRYWoN-N_L1o-MVmbIGOx7Plp0TP9GzOByNgQCgKFWl43-O7Lt8f0LqFvjxMQx27IkfJE&usqp=CAU",
        price: "Free",
        location: "Bloomsbury, London",
        rating: 4.3,
        openingHours: "Tue-Fri 13:00-17:00",
        website: "https://www.ucl.ac.uk/culture/petrie-museum"
    },
    {
        name: "Grant Museum of Zoology",
        category: "Natural History",
        description: "University museum housing over 68,000 zoological specimens, including rare and extinct animals.",
        image: "https://res.dayoutwiththekids.co.uk/image/upload/c_fill%2Cq_auto%2Cw_1278%2Ch_718/v1643713625/attractions/g/grant-museum-of-zoology-8470bc1d/GRANT_MUSEUM_2_lbrivn.jpg",
        price: "Free",
        location: "Bloomsbury, London",
        rating: 4.2,
        openingHours: "Tue-Sat 13:00-17:00",
        website: "https://www.ucl.ac.uk/culture/grant-museum-zoology"
    },
    {
        name: "Wellcome Collection",
        category: "Science",
        description: "Museum exploring the connections between medicine, life and art in the past, present and future.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrvKcaOgsZJx43rnvMREYf81Ac9GxJLLdS1g&s",
        price: "Free",
        location: "Euston Road, London",
        rating: 4.4,
        openingHours: "Daily 10:00-18:00",
        website: "https://wellcomecollection.org/"
    },
    {
        name: "Hunterian Museum",
        category: "Science",
        description: "Museum showcasing the Hunterian Collection of anatomical specimens and surgical instruments.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKejJMHQyJl7UwnGd1thXZwcraSXEaaKpnJw&s",
        price: "Free",
        location: "Lincoln's Inn Fields, London",
        rating: 4.1,
        openingHours: "Tue-Sat 10:00-17:00",
        website: "https://www.rcseng.ac.uk/museums-and-archives/hunterian-museum/"
    },
    {
        name: "2 Willow Road",
        category: "Art",
        description: "Innovative and influential Modernist home from 1939, designed by architect Ernő Goldfinger, featuring a significant collection of 20th-century art.",
        image: "https://imgs.search.brave.com/bfypKoCf6fqeufypzgFI7kIKtgaYPenC6532ILHsMRo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50YWNkbi5jb20v/bWVkaWEvYXR0cmFj/dGlvbnMtc3BsaWNl/LXNwcC02NzR4NDQ2/LzBiL2RmL2QyLzkw/LmpwZw",
        price: "£12",
        location: "Hampstead, London",
        rating: 4.4,
        openingHours: "Mar-Nov: Daily 11:00-16:30",
        website: "https://www.nationaltrust.org.uk/visit/london/2-willow-road"
    },
    {
        name: "Tate Britain",
        category: "Art",
        description: "National gallery of British art from 1500 to the present day, housing comprehensive collections of works by J.M.W. Turner and other major British artists.",
        image: "https://imgs.search.brave.com/4iKc_0dVCBqrAwdK0jYjhATqHlDFS44ldqFjKGHsbIE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDUw/MzU0NjA3L3Bob3Rv/L2xvbmRvbi1lbmds/YW5kLXdvcmtlcnMt/Y2xlYXItdGhlLXN0/ZXBzLWF0LXRhdGUt/YnJpdGFpbi1vbi1u/b3ZlbWJlci0xOC0y/MDEzLWluLWxvbmRv/bi1lbmdsYW5kLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1Q/bEVtWTZSSGRCZnYw/ZUJpZXBGRXI1cEtv/d0h1VkV4LVBnUWVh/X2d1bXhnPQ",
        price: "Free",
        location: "Millbank, London",
        rating: 4.3,
        openingHours: "Daily 10:00-18:00",
        website: "https://www.tate.org.uk/visit/tate-britain"
    },
    {
        name: "Sir John Soane's Museum",
        category: "Art",
        description: "Former home of neo-classical architect Sir John Soane, preserved as it was at the time of his death in 1837, housing his collection of antiquities and art.",
        image: "https://imgs.search.brave.com/bfypKoCf6fqeufypzgFI7kIKtgaYPenC6532ILHsMRo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50YWNkbi5jb20v/bWVkaWEvYXR0cmFj/dGlvbnMtc3BsaWNl/LXNwcC02NzR4NDQ2/LzBiL2RmL2QyLzkw/LmpwZw",
        price: "Free",
        location: "Lincoln's Inn Fields, London",
        rating: 4.5,
        openingHours: "Wed-Sun 10:00-17:00",
        website: "https://www.soane.org/"
    },
    {
        name: "Wallace Collection",
        category: "Art",
        description: "National museum displaying superb works of art collected in the 18th and 19th centuries, including paintings, furniture, porcelain, and arms and armor.",
        image: "https://littleoldworld.com/wp-content/uploads/2022/12/oval-room-the-wallace-collection.jpg",
        price: "Free",
        location: "Manchester Square, London",
        rating: 4.4,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.wallacecollection.org/"
    },
    {
        name: "The Postal Museum",
        category: "History",
        description: "Reveals the fascinating story of Britain's postal service with interactive exhibitions, Mail Rail underground railway, and the world's first postage stamp.",
        image: "https://imgs.search.brave.com/82MJzfVYECL4ceBzGIv_AhnppVe1Av-y0tALTO2TMvg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kZDc4/YjNteHRkNWRxLmNs/b3VkZnJvbnQubmV0/L21lZGlhL2ltYWdl/cy9EQ19Qb3N0YWxf/TXVzZXVtLTgyMHg2/MzAud2VicA",
        price: "£17",
        location: "Phoenix Place, London",
        rating: 4.3,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.postalmuseum.org/"
    },
    {
        name: "Charles Dickens Museum",
        category: "History",
        description: "Former home of Charles Dickens where he wrote Oliver Twist and Nicholas Nickleby, housing the world's most important collection of Dickens material.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQJZAVlbjzD3lrGJ7Gc-p8ww8aaS8brguC2w&s",
        price: "£10",
        location: "Doughty Street, London",
        rating: 4.2,
        openingHours: "Tue-Sun 10:00-17:00",
        website: "https://dickensmuseum.com/"
    },
    {
        name: "Freud Museum",
        category: "History",
        description: "Final home of Sigmund Freud, the founder of psychoanalysis, with his preserved study including the original psychoanalytic couch.",
        image: "https://imgs.search.brave.com/E5iIQ-3D4z45El0lCC_uXowPfdH9J3abGyoESOtsgzc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTMw/Mzg2MDQwMi9waG90/by9mcmV1ZC1tdXNl/dW0tdmllbm5hLmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1D/bnBiMVRTUjRsMzlv/LXI2YXVWU0ZmVDZK/WXlUVWRWa2MzUm9J/RFlYQTF3PQ",
        price: "£12",
        location: "Maresfield Gardens, London",
        rating: 4.1,
        openingHours: "Wed-Sun 12:00-17:00",
        website: "https://www.freud.org.uk/"
    },
    {
        name: "Sherlock Holmes Museum",
        category: "History",
        description: "Museum dedicated to the famous fictional detective at 221B Baker Street, recreating his Victorian lodgings with period furnishings.",
        image: "https://imgs.search.brave.com/wHJ3FxBOv561YjOgep7gs_gYq-tFptRuhcsaO7BaPio/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNTIx/OTU4Mjg0L3Bob3Rv/L2xvbmRvbi10aGUt/c2hlcmxvY2staG9s/bWVzLW11c2V1bS5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/Q3JKelVCWTl1azdk/dUJieGVoYVpld3At/YThWQjduRkRhWUJT/Snl0dUJiYz0",
        price: "£16",
        location: "Baker Street, London",
        rating: 3.8,
        openingHours: "Daily 09:30-18:00",
        website: "https://www.sherlock-holmes.co.uk/"
    },
    {
        name: "Royal Observatory Greenwich",
        category: "Science",
        description: "Historic site of the prime meridian and GMT, featuring the Great Equatorial Telescope and London's only planetarium.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ9C_76T6xKJ4Abob0i3xHXvJw0raa3seByg&s",
        price: "£16",
        location: "Greenwich, London",
        rating: 4.4,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.rmg.co.uk/royal-observatory"
    },
    {
        name: "Cutty Sark",
        category: "History",
        description: "World's only surviving tea clipper, now an award-winning visitor attraction where you can walk beneath the hull of this 150-year-old sailing vessel.",
        image: "https://imgs.search.brave.com/_x5ovdzDxcv7fLriC4i4HPHx_4utm69JMRSOPgMTQDY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTA2/MjA1NzU5Mi9waG90/by9lbmdsYW5kLWxv/bmRvbi1ncmVlbndp/Y2gtdGhlLWN1dHR5/LXNhcmsuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPXczMUNU/bmp1S2JwUTJVdk4x/elZNYkVFMjlGR3dD/ZWQ1NjJBZUNBdkRv/Rms9",
        price: "£17",
        location: "Greenwich, London",
        rating: 4.3,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.rmg.co.uk/cutty-sark"
    },
    {
        name: "Queen's House",
        category: "Art",
        description: "Masterpiece of 17th-century architecture by Inigo Jones, housing an internationally renowned art collection including works by Gainsborough and Turner.",
        image: "https://imgs.search.brave.com/LnENzdrHDitoxVcwn_ohuqnCoN_ARudM-zwgd_LyIZE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTc5/MjQzNzMyL3Bob3Rv/L3F1ZWVucy1ob3Vz/ZS1pbi1ncmVlbndp/Y2gtbG9uZG9uLWVu/Z2xhbmQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWFhLThz/ZTVzU014N29Iclk1/cl9iM2FfaENqZm5k/cWhqLU9mMG84aWR2/b009",
        price: "Free",
        location: "Greenwich, London",
        rating: 4.2,
        openingHours: "Daily 10:00-17:00",
        website: "https://www.rmg.co.uk/queens-house"
    },
    {
        name: "Arsenal Football Club Museum",
        category: "Sports",
        description: "History of Arsenal Football Club from Woolwich to Highbury and Emirates Stadium, showcasing trophies, memorabilia, and interactive exhibits.",
        image: "https://imgs.search.brave.com/y47_b2wYo7VfZZy8yMWX6GuY_CYkKSfszD0xXmqMJnI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy8x/LzEzL011c2V1bV9B/cnNlbmFsX0Zvb3Ri/YWxsX0NsdWJfTXVz/ZXVtLkpQRw",
        price: "£25",
        location: "Emirates Stadium, London",
        rating: 4.4,
        openingHours: "Daily 09:30-17:00",
        website: "https://www.arsenal.com/the-club/emirates-stadium/arsenal-museum"
    },
    {
        name: "Bank of England Museum",
        category: "History",
        description: "Story of the Bank from 1694 to today, featuring banknotes, coins, gold bars, and interactive displays about monetary policy.",
        image: "https://imgs.search.brave.com/YxpPGrhu8K7IlNpkBEnpB1GSsinac6RJcRxLS401O7w/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9h/L2E4L0xvbmRvbi5i/YW5rb2ZlbmdsYW5k/LmFycC5qcGc",
        price: "Free",
        location: "Threadneedle Street, London",
        rating: 4.2,
        openingHours: "Mon-Fri 10:00-17:00",
        website: "https://www.bankofengland.co.uk/museum"
    },
    {
        name: "Museum of Richmond",
        category: "History",
        description: "Celebrates the rich heritage of Richmond, Ham, Petersham, and Kew, featuring exhibitions on Richmond's history from prehistory to modern day.",
        image: "https://imgs.search.brave.com/oG6S6JW6COysJNipeTqCaRCaftyFTpEBasWJ7uXb7s4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZS53bXNtLmNvLzVh/MzhmMTljZGFmOGQv/bXVzZXVtLW9mLXJp/Y2htb25kLmpwZz9x/dWFsaXR5PTgwJndp/ZHRoPTc1MCZoZWln/aHQ9NTAwJmFzcGVj/dF9yYXRpbz03NTA6/NTAw",
        price: "Free",
        location: "Richmond, London",
        rating: 4.1,
        openingHours: "Tue-Sat 11:00-17:00",
        website: "https://www.museumofrichmond.com/"
    },
    {
        name: "Ham House and Garden",
        category: "History",
        description: "Rare and atmospheric 17th-century Stuart house on the banks of the River Thames, filled with historic textiles, furniture, and paintings.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5idsGno_IP8fdRgld6HFzNZclR-RcEOIIgw&s",
        price: "£15",
        location: "Richmond, London",
        rating: 4.4,
        openingHours: "Selected days 11:00-17:00",
        website: "https://www.nationaltrust.org.uk/visit/london/ham-house-and-garden"
    },
    {
        name: "World Rugby Museum",
        category: "Sports",
        description: "World's most extensive rugby collection at Twickenham Stadium, with over 38,000 objects telling the story of rugby from origins to present day.",
        image: "https://imgs.search.brave.com/1vi7l724iFyKnuAyTFGd08ElFZIJIZJ0bM8pJKewLek/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3RhZGl1bXRvdXIu/Y28udWsvd3AtY29u/dGVudC91cGxvYWRz/LzIwMjQvMTEvVHdp/Y2tlbmhhbS1Xb3Js/ZC1SdWdieS1NdXNl/dW0tVHJvcGh5LUNv/bGxlY3Rpb24tNzA1/eDQ3MC5qcGc",
        price: "£15",
        location: "Twickenham Stadium, London",
        rating: 4.2,
        openingHours: "Tue-Sat 10:00-17:00",
        website: "https://worldrugbymuseum.com/"
    },
    {
        name: "Bruce Castle Museum",
        category: "History",
        description: "Grade I listed 16th-century manor house in Tottenham, housing local history collections including postal history and Tottenham Hotspur displays.",
        image: "https://image.wmsm.co/9bd971880debed811902cafb5e11c2a0/bruce-castle-museum-london-1.jpg?quality=80&width=1280",
        price: "Free",
        location: "Tottenham, London",
        rating: 4.0,
        openingHours: "Wed-Sun 13:00-17:00",
        website: "https://www.haringey.gov.uk/libraries-sport-and-leisure/culture-and-entertainment/visiting-haringey/bruce-castle-museum"
    },
    {
        name: "Valence House Museum",
        category: "History",
        description: "Only surviving manor house in Dagenham, dating back to medieval times, telling the story of Barking and Dagenham through artifacts and art.",
        image: "https://imgs.search.brave.com/JSJZEBxrVVFx28-wrGN6TxHAItes2pLjhryoD3TXMmo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy82/LzY4L1ZhbGVuY2Vf/SG91c2VfLV9nZW9n/cmFwaC5vcmcudWtf/LV8yODI1NDcyLmpw/Zw",
        price: "Free",
        location: "Dagenham, London",
        rating: 4.1,
        openingHours: "Tue-Sat 10:00-16:00",
        website: "https://www.lbbd.gov.uk/valence-house-museum"
    },
    {
        name: "Headstone Manor & Museum",
        category: "History",
        description: "14th-century moated manor house in Harrow, telling the story of Harrow through the ages with interactive displays and over 100,000 objects.",
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/25/20/f2/91/headstone-manor.jpg?w=1200&h=-1&s=1",
        price: "Free",
        location: "Harrow, London",
        rating: 4.2,
        openingHours: "Wed-Sun 12:00-17:00",
        website: "https://headstonemanor.org/"
    },
    {
        name: "Museum of Croydon",
        category: "History",
        description: "History of Croydon from 1800 to present, featuring local history exhibitions and the Riesco Collection of Chinese ceramics.",
        image: "https://imgs.search.brave.com/Ga_NIamcaBCjMeo03jmmN6TjE4fgGNNSyOKpA9VpJWY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9kM2Qw/MHN3eWhyNjduZC5j/bG91ZGZyb250Lm5l/dC93ODAwaDgwMC9M/U1dfQ1JPWV9sb2Nh/dGlvbl9pbWFnZV8x/LmpwZw",
        price: "Free",
        location: "Croydon, London",
        rating: 4.0,
        openingHours: "Wed-Sat 10:30-17:00",
        website: "https://museumofcroydon.com/"
    },
    {
        name: "Bethlem Museum of the Mind",
        category: "History",
        description: "Explores the history of mental healthcare and treatment, housing historic archives and art collection of Bethlem Royal Hospital since 1247.",
        image: "https://office-breaks.com/wp-content/uploads/2016/11/Bethlem9-768x576.jpg",
        price: "Free",
        location: "Bromley, London",
        rating: 4.1,
        openingHours: "Wed-Fri 10:00-17:00",
        website: "https://museumofthemind.org.uk/"
    },
    {
        name: "Wandsworth Museum",
        category: "History",
        description: "Celebrates the history of Wandsworth borough with archaeological finds, social history objects, photographs, and artworks.",
        image: "https://imgs.search.brave.com/Gmtk7sw4fqfwuKqnBayHITysIUju-kYq4iq8lpJI7k4/rs:fit:860:0:0:0/g:ce/aHR0cDovL2Zhcm04/LnN0YXRpY2ZsaWNr/ci5jb20vNzE5My82/ODAzNzY5MTA2X2Nk/ZDlhYzZjMzMuanBn",
        price: "Free",
        location: "Wandsworth, London",
        rating: 3.9,
        openingHours: "Sat 10:00-17:00",
        website: "https://www.wandsworthmuseum.co.uk/"
    }
];

// Enhance all museums with additional data fields
const enhancedMuseums = museums.map(enhanceMuseumData);

// Pagination variables
let currentPage = 1;
const museumsPerPage = 10;
let currentMuseums = [];

// Favorites system
let favorites = JSON.parse(localStorage.getItem('museumFavorites')) || [];

// Display museums in the grid with pagination
function displayMuseums(museumsToShow) {
    console.log('Displaying museums:', museumsToShow);
    const museumsGrid = document.getElementById('museumsGrid');
    console.log('Museums grid found:', museumsGrid);
    
    if (!museumsGrid) {
        console.error('Museums grid not found!');
        return;
    }
    
    // Store current museums for pagination
    currentMuseums = museumsToShow;
    currentPage = 1;
    
    // Display first page
    displayCurrentPage();
    
    // Update pagination controls
    updatePaginationControls();
}

// Display current page of museums
function displayCurrentPage() {
    const museumsGrid = document.getElementById('museumsGrid');
    museumsGrid.innerHTML = '';
    
    const startIndex = (currentPage - 1) * museumsPerPage;
    const endIndex = startIndex + museumsPerPage;
    const pageMuseums = currentMuseums.slice(startIndex, endIndex);
    
    console.log(`Displaying page ${currentPage}: museums ${startIndex + 1}-${Math.min(endIndex, currentMuseums.length)}`);
    
    pageMuseums.forEach((museum, index) => {
        console.log(`Creating card for museum ${startIndex + index + 1}:`, museum.name);
        const museumCard = createMuseumCard(museum);
        museumsGrid.appendChild(museumCard);
    });
    
    // Update museum count display
    updateMuseumCount();
}

// Update pagination controls
function updatePaginationControls() {
    const paginationContainer = document.getElementById('pagination');
    if (!paginationContainer) return;
    
    const totalPages = Math.ceil(currentMuseums.length / museumsPerPage);
    
    let paginationHTML = '';
    
    // Previous button
    if (currentPage > 1) {
        paginationHTML += `<button class="pagination-btn" onclick="goToPage(${currentPage - 1})">
            <i class="fas fa-chevron-left"></i> Previous
        </button>`;
    }
    
    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        if (i === currentPage) {
            paginationHTML += `<span class="pagination-page active">${i}</span>`;
        } else if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `<button class="pagination-btn" onclick="goToPage(${i})">${i}</button>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += `<span class="pagination-ellipsis">...</span>`;
        }
    }
    
    // Next button
    if (currentPage < totalPages) {
        paginationHTML += `<button class="pagination-btn" onclick="goToPage(${currentPage + 1})">
            Next <i class="fas fa-chevron-right"></i>
        </button>`;
    }
    
    paginationContainer.innerHTML = paginationHTML;
}

// Go to specific page
function goToPage(page) {
    const totalPages = Math.ceil(currentMuseums.length / museumsPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayCurrentPage();
    updatePaginationControls();
    
    // Scroll to top of museums section
    const museumsSection = document.getElementById('museums');
    if (museumsSection) {
        museumsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Update museum count display
function updateMuseumCount() {
    const totalMuseums = currentMuseums.length;
    const startIndex = (currentPage - 1) * museumsPerPage + 1;
    const endIndex = Math.min(currentPage * museumsPerPage, totalMuseums);
    
    const countDisplay = document.getElementById('museumCount');
    if (countDisplay) {
        countDisplay.textContent = `Showing ${startIndex}-${endIndex} of ${totalMuseums} museums`;
    }
}

// Favorites system functions
function toggleFavorite(museumName) {
    const index = favorites.indexOf(museumName);
    if (index > -1) {
        // Remove from favorites
        favorites.splice(index, 1);
        showNotification(`${museumName} removed from favorites`, 'info');
    } else {
        // Add to favorites
        favorites.push(museumName);
        showNotification(`${museumName} added to favorites!`, 'success');
    }
    
    // Save to localStorage
    localStorage.setItem('museumFavorites', JSON.stringify(favorites));
    
    // Update favorite buttons
    updateFavoriteButtons();
    
    // Update favorites count in header
    updateFavoritesCount();
}

function isFavorite(museumName) {
    return favorites.includes(museumName);
}

function updateFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        const museumName = button.getAttribute('data-museum');
        if (isFavorite(museumName)) {
            button.innerHTML = '<i class="fas fa-heart"></i>';
            button.classList.add('favorited');
        } else {
            button.innerHTML = '<i class="far fa-heart"></i>';
            button.classList.remove('favorited');
        }
    });
}

function updateFavoritesCount() {
    const favoritesCount = document.getElementById('favoritesCount');
    if (favoritesCount) {
        favoritesCount.textContent = favorites.length;
        if (favorites.length === 0) {
            favoritesCount.style.display = 'none';
        } else {
            favoritesCount.style.display = 'inline';
        }
    }
}

function showFavorites() {
    const favoriteMuseums = museums.filter(museum => favorites.includes(museum.name));
    if (favoriteMuseums.length === 0) {
        showNotification('No favorite museums yet. Start adding some!', 'info');
        return;
    }
    
    currentMuseums = favoriteMuseums;
    currentPage = 1;
    displayCurrentPage();
    updatePaginationControls();
    
    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    
    // Update section title
    const sectionTitle = document.querySelector('.museums-section h2');
    if (sectionTitle) {
        sectionTitle.textContent = `My Favorite Museums (${favorites.length})`;
    }
    
    // Show/hide appropriate buttons
    document.querySelector('.favorites-filter').style.display = 'none';
    document.querySelector('.show-all-btn').style.display = 'inline-block';
    
    showNotification(`Showing ${favorites.length} favorite museums`, 'success');
}

function showAllMuseums() {
    currentMuseums = museums;
    currentPage = 1;
    displayCurrentPage();
    updatePaginationControls();
    
    // Update section title
    const sectionTitle = document.querySelector('.museums-section h2');
    if (sectionTitle) {
        sectionTitle.textContent = 'Featured Museums';
    }
    
    // Show/hide appropriate buttons
    document.querySelector('.favorites-filter').style.display = 'inline-block';
    document.querySelector('.show-all-btn').style.display = 'none';
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()" class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Create individual museum card
function createMuseumCard(museum) {
    console.log('Creating card for museum:', museum.name);
    
    const card = document.createElement('div');
    card.className = 'museum-card';
    const isFavorited = isFavorite(museum.name);
    
    // Create the card HTML - CLEAN PRODUCTION VERSION!
    card.innerHTML = `
        <div class="museum-image">
            <img src="${museum.image}" alt="${museum.name}" onerror="this.src='https://via.placeholder.com/300x200/4a90e2/ffffff?text=${encodeURIComponent(museum.name)}'">
            <div class="price-tag">${museum.price}</div>
            <button class="favorite-btn ${isFavorited ? 'favorited' : ''}" 
                    title="${isFavorited ? 'Remove from favorites' : 'Add to favorites'}">
                <i class="fas fa-${isFavorited ? 'heart' : 'heart'}"></i>
            </button>
        </div>
        <div class="museum-content">
            <h3>${museum.name}</h3>
            <p>${museum.description}</p>
            <div class="museum-details">
                <div class="rating">${createStarRating(museum.rating)}</div>
                <div class="location"><i class="fas fa-map-marker-alt"></i> ${museum.location}</div>
                <div class="hours"><i class="fas fa-clock"></i> ${museum.openingHours}</div>
            </div>
            <div class="museum-actions">
                <button class="btn btn-outline learn-more-btn">Learn More</button>
                <a href="${museum.website}" target="_blank" class="btn btn-primary">Visit Website</a>
                <button class="btn btn-secondary visit-btn" 
                        ${userProgress.visitedMuseums.includes(museum.name) ? 'disabled' : ''} 
                        title="${userProgress.visitedMuseums.includes(museum.name) ? 'Already visited' : 'Mark as visited'}">
                    ${userProgress.visitedMuseums.includes(museum.name) ? '✓ Visited' : 'Mark Visited'}
                </button>
            </div>
        </div>
    `;
    
    // Add clean event listeners
    const learnMoreBtn = card.querySelector('.learn-more-btn');
    const favoriteBtn = card.querySelector('.favorite-btn');
    const visitBtn = card.querySelector('.visit-btn');
    
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function() {
            // Redirect to museum details page instead of modal
            window.location.href = `museum-details.html?museum=${encodeURIComponent(museum.name)}`;
        });
    }
    
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', function() {
            toggleFavorite(museum.name);
        });
    }
    
    if (visitBtn && !visitBtn.disabled) {
        visitBtn.addEventListener('click', function() {
            markMuseumAsVisited(museum.name);
            this.textContent = '✓ Visited';
            this.classList.add('visited');
            this.disabled = true;
        });
    }
    
    return card;
}

// Create star rating display
function createStarRating(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Setup event listeners
function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', handleSearch);

    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', handleFilter);
    });

    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', handleSort);

    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', handleContactForm);
    
    // Add global click handler for museum card buttons - ULTRA BULLETPROOF VERSION!
    document.addEventListener('click', function(e) {
        // Learn More button
        if (e.target.classList.contains('learn-more-btn')) {
            // Find the museum name from the button's parent card
            const card = e.target.closest('.museum-card');
            const museumName = card.querySelector('h3').textContent;
            console.log('Global handler: Learn More clicked for:', museumName);
            // Redirect to museum details page instead of modal
            window.location.href = `museum-details.html?museum=${encodeURIComponent(museumName)}`;
        }
        
        // Favorite button
        if (e.target.classList.contains('favorite-btn')) {
            // Find the museum name from the button's parent card
            const card = e.target.closest('.museum-card');
            const museumName = card.querySelector('h3').textContent;
            console.log('Global handler: Favorite clicked for:', museumName);
            toggleFavorite(museumName);
        }
        
        // Visit button
        if (e.target.classList.contains('visit-btn') && !e.target.disabled) {
            // Find the museum name from the button's parent card
            const card = e.target.closest('.museum-card');
            const museumName = card.querySelector('h3').textContent;
            console.log('Global handler: Visit clicked for:', museumName);
            markMuseumAsVisited(museumName);
            e.target.textContent = '✓ Visited';
            e.target.classList.add('visited');
            e.target.disabled = true;
        }
    });
}

// Handle search
function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filteredMuseums = enhancedMuseums.filter(museum =>
        museum.name.toLowerCase().includes(searchTerm) ||
        museum.description.toLowerCase().includes(searchTerm) ||
        museum.category.toLowerCase().includes(searchTerm)
    );
    displayMuseums(filteredMuseums);
}

// Handle filtering
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    const filteredMuseums = filter === 'all'
        ? enhancedMuseums
        : enhancedMuseums.filter(museum => museum.category.toLowerCase() === filter);
    displayMuseums(filteredMuseums);
}

// Theme management
let currentTheme = localStorage.getItem('museumTheme') || 'light';

// Gamification system
let userProgress = JSON.parse(localStorage.getItem('museumProgress')) || {
    visitedMuseums: [],
    totalPoints: 0,
    level: 1,
    achievements: []
};

// Advanced Filters state
let activeFilters = {
    price: [],
    rating: [],
    time: [],
    accessibility: []
};

// Handle sorting
function handleSort() {
    const sortValue = document.getElementById('sortSelect').value;
    const sortedMuseums = [...currentMuseums]; // Create a copy to avoid mutating original
    
    switch(sortValue) {
        case 'name':
            sortedMuseums.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sortedMuseums.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'rating':
            sortedMuseums.sort((a, b) => b.rating - a.rating);
            break;
        case 'rating-low':
            sortedMuseums.sort((a, b) => a.rating - b.rating);
            break;
        case 'price':
            sortedMuseums.sort((a, b) => {
                const aPrice = a.price === 'Free' ? 0 : parseFloat(a.price.replace('£', ''));
                const bPrice = b.price === 'Free' ? 0 : parseFloat(b.price.replace('£', ''));
                return aPrice - bPrice;
            });
            break;
        case 'price-high':
            sortedMuseums.sort((a, b) => {
                const aPrice = a.price === 'Free' ? 0 : parseFloat(a.price.replace('£', ''));
                const bPrice = b.price === 'Free' ? 0 : parseFloat(b.price.replace('£', ''));
                return bPrice - aPrice;
            });
            break;
        case 'distance':
            sortedMuseums.sort((a, b) => {
                // Simple distance calculation from central London (Trafalgar Square coordinates)
                const centralLondon = { lat: 51.5074, lng: -0.1278 };
                const aDistance = calculateDistance(a, centralLondon);
                const bDistance = calculateDistance(b, centralLondon);
                return aDistance - bDistance;
            });
            break;
        default:
            break;
    }
    
    // Update current museums and display
    currentMuseums = sortedMuseums;
    currentPage = 1;
    displayCurrentPage();
    updatePaginationControls();
    
    // Show sorting notification
    const sortLabels = {
        'name': 'Name (A-Z)',
        'name-desc': 'Name (Z-A)',
        'rating': 'Rating (Highest First)',
        'rating-low': 'Rating (Lowest First)',
        'price': 'Price (Free First)',
        'price-high': 'Price (Expensive First)',
        'distance': 'Distance from Central London'
    };
    showNotification(`Sorted by: ${sortLabels[sortValue]}`, 'info');
}

// Calculate distance from central London (approximate)
function calculateDistance(museum, centralLondon) {
    // This is a simplified distance calculation
    // In a real app, you'd use proper geocoding and distance APIs
    
    // Extract coordinates from museum data if available
    // For now, we'll use a simple mapping based on location names
    const location = museum.location.toLowerCase();
    
    if (location.includes('trafalgar') || location.includes('westminster') || location.includes('soho')) {
        return 0; // Central London
    } else if (location.includes('kensington') || location.includes('chelsea') || location.includes('mayfair')) {
        return 2; // West London
    } else if (location.includes('camden') || location.includes('hampstead') || location.includes('islington')) {
        return 3; // North London
    } else if (location.includes('greenwich') || location.includes('canary wharf') || location.includes('docklands')) {
        return 8; // East London
    } else if (location.includes('richmond') || location.includes('twickenham') || location.includes('harrow')) {
        return 12; // Outer London
    } else {
        return 5; // Default distance
    }
}

// Advanced Filter Functions
function setupAdvancedFilters() {
    const applyBtn = document.getElementById('applyFilters');
    const clearBtn = document.getElementById('clearFilters');
    const toggleBtn = document.getElementById('toggleAdvancedFilters');
    
    applyBtn.addEventListener('click', applyAdvancedFilters);
    clearBtn.addEventListener('click', clearAdvancedFilters);
    toggleBtn.addEventListener('click', toggleAdvancedFilters);
    
    // Setup individual filter change listeners
    setupFilterChangeListeners();
}

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    // Apply saved theme on load
    applyTheme(currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('museumTheme', currentTheme);
    applyTheme(currentTheme);
    
    // Update button text and icon
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    
    if (currentTheme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
        showNotification('🌙 Dark mode activated!', 'success');
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
        showNotification('☀️ Light mode activated!', 'success');
    }
}

function applyTheme(theme) {
    document.body.className = theme === 'dark' ? 'dark-theme' : '';
    
    // Update theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    const text = themeToggle.querySelector('span');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        text.textContent = 'Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        text.textContent = 'Dark Mode';
    }
}

// Gamification Functions
function initializeGamification() {
    updateProgressDashboard();
    setupAchievementSystem();
}

function updateProgressDashboard() {
    // Update Museum Explorer progress
    const visitedCount = userProgress.visitedMuseums.length;
    const explorerProgress = (visitedCount / enhancedMuseums.length) * 100;
    document.getElementById('visitedCount').textContent = visitedCount;
    document.getElementById('explorerProgress').style.width = `${explorerProgress}%`;
    
    // Update Favorites progress
    const favoritesCount = favorites.length;
    const favoritesProgress = Math.min((favoritesCount / 10) * 100, 100);
    document.getElementById('favoritesProgressCount').textContent = favoritesCount;
    document.getElementById('favoritesProgress').style.width = `${favoritesProgress}%`;
    
    // Update Points and Level
    document.getElementById('totalPoints').textContent = userProgress.totalPoints;
    document.getElementById('userLevel').textContent = userProgress.level;
}

function addPoints(points, reason) {
    userProgress.totalPoints += points;
    
    // Level up system (every 100 points = 1 level)
    const newLevel = Math.floor(userProgress.totalPoints / 100) + 1;
    if (newLevel > userProgress.level) {
        userProgress.level = newLevel;
        showAchievement(`🎉 Level Up! You're now Level ${newLevel}!`, 'success');
        showNotification(`🎊 LEVEL UP! You've reached Level ${newLevel}!`, 'success');
    }
    
    // Save progress
    localStorage.setItem('museumProgress', JSON.stringify(userProgress));
    updateProgressDashboard();
    
    // Show points notification
    showNotification(`+${points} points! ${reason}`, 'success');
}

function markMuseumAsVisited(museumName) {
    if (!userProgress.visitedMuseums.includes(museumName)) {
        userProgress.visitedMuseums.push(museumName);
        addPoints(10, `Visited ${museumName}`);
        
        // Check for achievements
        checkAchievements();
        
        // Save progress
        localStorage.setItem('museumProgress', JSON.stringify(userProgress));
        updateProgressDashboard();
    }
}

function checkAchievements() {
    const visitedCount = userProgress.visitedMuseums.length;
    const favoritesCount = favorites.length;
    
    // First museum visit
    if (visitedCount === 1 && !userProgress.achievements.includes('first_visit')) {
        userProgress.achievements.push('first_visit');
        showAchievement('🎯 First Steps! Visited your first museum', 'success');
        addPoints(25, 'First museum visit!');
    }
    
    // 5 museums visited
    if (visitedCount === 5 && !userProgress.achievements.includes('explorer')) {
        userProgress.achievements.push('explorer');
        showAchievement('🏆 Explorer! Visited 5 museums', 'success');
        addPoints(50, 'Explorer achievement!');
    }
    
    // 10 museums visited
    if (visitedCount === 10 && !userProgress.achievements.includes('adventurer')) {
        userProgress.achievements.push('adventurer');
        showAchievement('🌟 Adventurer! Visited 10 museums', 'success');
        addPoints(100, 'Adventurer achievement!');
    }
    
    // First favorite
    if (favoritesCount === 1 && !userProgress.achievements.includes('first_favorite')) {
        userProgress.achievements.push('first_favorite');
        showAchievement('❤️ Heart Collector! Added your first favorite', 'success');
        addPoints(25, 'First favorite!');
    }
    
    // 5 favorites
    if (favoritesCount === 5 && !userProgress.achievements.includes('favorite_collector')) {
        userProgress.achievements.push('favorite_collector');
        showAchievement('💎 Collector! Added 5 favorites', 'success');
        addPoints(50, 'Favorite collector!');
    }
}

function showAchievement(message, type = 'success') {
    // Create achievement notification
    const achievement = document.createElement('div');
    achievement.className = `achievement-notification ${type}`;
    achievement.innerHTML = `
        <div class="achievement-content">
            <i class="fas fa-trophy"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(achievement);
    
    // Animate in
    setTimeout(() => {
        achievement.classList.add('show');
    }, 100);
    
    // Remove after 5 seconds
    setTimeout(() => {
        achievement.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(achievement);
        }, 300);
    }, 5000);
}

function setupAchievementSystem() {
    // Add visit buttons to museum cards
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('visit-btn')) {
            const museumName = e.target.getAttribute('data-museum');
            markMuseumAsVisited(museumName);
            
            // Update the button text and state
            e.target.textContent = '✓ Visited';
            e.target.classList.add('visited');
            e.target.disabled = true;
            
            // Update the progress dashboard
            updateProgressDashboard();
        }
    });
}

function toggleAdvancedFilters() {
    const filtersContainer = document.getElementById('advancedFilters');
    const toggleBtn = document.getElementById('toggleAdvancedFilters');
    const toggleText = toggleBtn.querySelector('span');
    const toggleIcon = toggleBtn.querySelector('.fa-chevron-down');
    
    if (filtersContainer.style.display === 'none') {
        // Show filters
        filtersContainer.style.display = 'block';
        toggleText.textContent = 'Hide Advanced Filters';
        toggleIcon.classList.remove('fa-chevron-down');
        toggleIcon.classList.add('fa-chevron-up');
        
        // Add smooth animation
        filtersContainer.style.opacity = '0';
        filtersContainer.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            filtersContainer.style.transition = 'all 0.3s ease';
            filtersContainer.style.opacity = '1';
            filtersContainer.style.transform = 'translateY(0)';
        }, 10);
        
        showNotification('Advanced filters expanded', 'info');
    } else {
        // Hide filters
        filtersContainer.style.transition = 'all 0.3s ease';
        filtersContainer.style.opacity = '0';
        filtersContainer.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            filtersContainer.style.display = 'none';
        }, 300);
        
        toggleText.textContent = 'Show Advanced Filters';
        toggleIcon.classList.remove('fa-chevron-up');
        toggleIcon.classList.add('fa-chevron-down');
        
        showNotification('Advanced filters collapsed', 'info');
    }
}

function setupFilterChangeListeners() {
    // Price filters
    document.querySelectorAll('.price-filter').forEach(checkbox => {
        checkbox.addEventListener('change', updateActiveFiltersCount);
    });
    
    // Rating filters
    document.querySelectorAll('.rating-filter').forEach(checkbox => {
        checkbox.addEventListener('change', updateActiveFiltersCount);
    });
    
    // Time filters
    document.querySelectorAll('.time-filter').forEach(checkbox => {
        checkbox.addEventListener('change', updateActiveFiltersCount);
    });
    
    // Accessibility filters
    document.querySelectorAll('.accessibility-filter, .family-filter').forEach(checkbox => {
        checkbox.addEventListener('change', updateActiveFiltersCount);
    });
}

function updateActiveFiltersCount() {
    let totalActive = 0;
    
    // Count active price filters
    totalActive += document.querySelectorAll('.price-filter:checked').length;
    totalActive += document.querySelectorAll('.rating-filter:checked').length;
    totalActive += document.querySelectorAll('.time-filter:checked').length;
    totalActive += document.querySelectorAll('.accessibility-filter:checked, .family-filter:checked').length;
    
    document.getElementById('activeFiltersCount').textContent = `${totalActive} filter${totalActive !== 1 ? 's' : ''} active`;
}

function applyAdvancedFilters() {
    // Collect all active filters
    activeFilters.price = Array.from(document.querySelectorAll('.price-filter:checked')).map(cb => cb.value);
    activeFilters.rating = Array.from(document.querySelectorAll('.rating-filter:checked')).map(cb => cb.value);
    activeFilters.time = Array.from(document.querySelectorAll('.time-filter:checked')).map(cb => cb.value);
    activeFilters.accessibility = Array.from(document.querySelectorAll('.accessibility-filter:checked, .family-filter:checked')).map(cb => cb.value);
    
    // Apply filters to current museums
    const filteredMuseums = filterMuseumsByAdvancedCriteria(enhancedMuseums);
    
    // Update display
    currentMuseums = filteredMuseums;
    currentPage = 1;
    displayMuseums(filteredMuseums);
    
    // Show notification
    const activeCount = Object.values(activeFilters).flat().length;
    if (activeCount > 0) {
        showNotification(`Applied ${activeCount} filter${activeCount !== 1 ? 's' : ''} - showing ${filteredMuseums.length} museums`, 'success');
    } else {
        showNotification('No filters applied - showing all museums', 'info');
    }
}

function clearAdvancedFilters() {
    // Uncheck all filter checkboxes
    document.querySelectorAll('.price-filter, .rating-filter, .time-filter, .accessibility-filter, .family-filter').forEach(cb => {
        cb.checked = false;
    });
    
    // Reset active filters
    activeFilters = {
        price: [],
        rating: [],
        time: [],
        accessibility: []
    };
    
    // Update count
    updateActiveFiltersCount();
    
    // Reset to all museums
    currentMuseums = enhancedMuseums;
    currentPage = 1;
    displayMuseums(enhancedMuseums);
    
    showNotification('All filters cleared', 'info');
}

function filterMuseumsByAdvancedCriteria(museumsToFilter) {
    return museumsToFilter.filter(museum => {
        // Price filter
        if (activeFilters.price.length > 0) {
            const museumPrice = museum.price === 'Free' ? 'free' : 
                              parseFloat(museum.price.replace('£', '')) <= 10 ? 'low' :
                              parseFloat(museum.price.replace('£', '')) <= 20 ? 'medium' : 'high';
            
            if (!activeFilters.price.includes(museumPrice)) {
                return false;
            }
        }
        
        // Rating filter
        if (activeFilters.rating.length > 0) {
            const minRating = Math.min(...activeFilters.rating.map(r => parseInt(r)));
            if (museum.rating < minRating) {
                return false;
            }
        }
        
        // Time filter
        if (activeFilters.time.length > 0) {
            let passesTimeFilter = false;
            
            if (activeFilters.time.includes('today')) {
                // Simple check for today (you could make this more sophisticated)
                passesTimeFilter = true; // For now, assume all are open today
            }
            
            if (activeFilters.time.includes('weekend')) {
                // Check if museum has weekend hours
                if (museum.openingHours && museum.openingHours.toLowerCase().includes('weekend')) {
                    passesTimeFilter = true;
                }
            }
            
            if (activeFilters.time.includes('evening')) {
                // Check if museum has evening hours
                if (museum.openingHours && museum.openingHours.toLowerCase().includes('evening')) {
                    passesTimeFilter = true;
                }
            }
            
            if (!passesTimeFilter) {
                return false;
            }
        }
        
        // Accessibility filter
        if (activeFilters.accessibility.length > 0) {
            // This is a simplified check - you could add accessibility data to your museum objects
            // For now, we'll assume all museums have basic accessibility
            if (activeFilters.accessibility.includes('wheelchair')) {
                // You could add wheelchair access data to your museum objects
                // For now, assume all have it
            }
            
            if (activeFilters.accessibility.includes('family')) {
                // You could add family-friendly data to your museum objects
                // For now, assume all are family-friendly
            }
        }
        
        return true;
    });
}

// Show museum details (placeholder)
function showMuseumDetails(museumName) {
    // Find the museum data
    const museum = museums.find(m => m.name === museumName);
    if (!museum) return;
    
    // FIXED: Remove any existing modals first
    const existingModal = document.querySelector('.museum-details-modal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Create a detailed modal or expand the card
    const detailsHTML = `
        <div class="museum-details-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${museum.name}</h2>
                    <button class="close-modal" onclick="closeMuseumDetails()">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="museum-hero">
                        <img src="${museum.image}" alt="${museum.name}" onerror="this.src='https://via.placeholder.com/600x300/4a90e2/ffffff?text=${encodeURIComponent(museum.name)}'">
                        <div class="museum-hero-info">
                            <div class="price-tag-large">${museum.price}</div>
                            <div class="rating-large">${createStarRating(museum.rating)}</div>
                        </div>
                    </div>
                    <div class="museum-info">
                        <p class="description">${museum.description}</p>
                        <div class="info-grid">
                            <div class="info-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span><strong>Location:</strong> ${museum.location}</span>
                            </div>
                            <div class="info-item">
                                <i class="fas fa-clock"></i>
                                <span><strong>Hours:</strong> ${museum.openingHours}</span>
                            </div>
                            <div class="info-item">
                                <i class="fas fa-tag"></i>
                                <span><strong>Category:</strong> ${museum.category}</span>
                            </div>
                        </div>
                        <div class="action-buttons">
                            <a href="${museum.website}" target="_blank" class="btn btn-primary">
                                <i class="fas fa-external-link-alt"></i> Visit Website
                            </a>
                            <button class="btn btn-secondary visit-btn" data-museum="${museum.name}" 
                                    ${userProgress.visitedMuseums.includes(museum.name) ? 'disabled' : ''} 
                                    onclick="markMuseumAsVisited('${museum.name}')">
                                ${userProgress.visitedMuseums.includes(museum.name) ? '✓ Already Visited' : 'Mark as Visited'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const modal = document.createElement('div');
    modal.innerHTML = detailsHTML;
    document.body.appendChild(modal);
    
    // Show modal with animation
    setTimeout(() => {
        modal.querySelector('.museum-details-modal').classList.add('show');
    }, 10);
}

function closeMuseumDetails() {
    // FIXED: Find and remove ALL modals to ensure cleanup
    const modals = document.querySelectorAll('.museum-details-modal');
    modals.forEach(modal => {
        modal.classList.remove('show');
        setTimeout(() => {
            if (modal.parentElement) {
                modal.parentElement.remove();
            } else {
                modal.remove();
            }
        }, 300);
    });
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('museum-details-modal')) {
        closeMuseumDetails();
    }
});

// Handle contact form
function handleContactForm(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    if (name && email && message) {
        alert('Thank you for your message! We\'ll get back to you soon.');
        e.target.reset();
    } else {
        alert('Please fill in all fields.');
    }
}

// Smooth scrolling
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId);
        });
    });
}

// Scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId.substring(1));
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Mobile menu toggle
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize museum directory
    if (enhancedMuseums && enhancedMuseums.length > 0) {
        console.log(`Museum directory loaded with ${enhancedMuseums.length} museums`);
    } else {
        console.error('Museums array is empty or undefined!');
    }
    
    displayMuseums(enhancedMuseums);
    setupEventListeners();
    setupSmoothScrolling();
    setupMobileMenu();
    
    // Setup advanced filters
    setupAdvancedFilters();
    
    // Setup theme toggle
    setupThemeToggle();
    
    // Initialize gamification system
    initializeGamification();
    
    // Initialize favorites system
    updateFavoritesCount();
    updateFavoriteButtons();

    // Update museum count in about section
    const museumCount = document.querySelector('.stats .stat h3');
    if (museumCount) {
        museumCount.textContent = enhancedMuseums.length + '+';
    }
    
    console.log('London Museum Directory initialized successfully!');
    
    // Make functions globally available for inline onclick
    window.showMuseumDetails = showMuseumDetails;
    window.toggleFavorite = toggleFavorite;
    window.markMuseumAsVisited = markMuseumAsVisited;
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
