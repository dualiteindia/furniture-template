export const categories = [
  { 
    id: "chairs", 
    name: "Chairs", 
    image: "https://www.dropbox.com/scl/fi/210q65874jagl2m3yjo3l/jy8pSvQduJQtKjlAIDpy9nizzI.avif?rlkey=i2yy87t3btlhwnve94nseej1v&st=bxi3qr32&raw=1" 
  },
  { 
    id: "sofas", 
    name: "Sofas", 
    image: "https://www.dropbox.com/scl/fi/56i2aflszf1kvubu6uzpu/scGrDwY9kfsm5OPaAS0g5czZPsI.avif?rlkey=v1hyc0rkx8lmd8kbiscqyolm8&st=ixicfz5x&raw=1" 
  },
  { 
    id: "sidetables", 
    name: "Sidetables", 
    image: "https://www.dropbox.com/scl/fi/4dcfeqdu4l96udh22l3dv/BjWi3JQ7NZMnDIk1VNMY45PU.avif?rlkey=hl9bku4bpbo8kxbrhawfiqwrr&st=cqembl7g&raw=1" 
  },
  { 
    id: "beds", 
    name: "Beds", 
    image: "https://www.dropbox.com/scl/fi/sb4onomd07hik1z9ee30m/2f2EOLtslGI8rZ8ZTgAlGatL0c.avif?rlkey=1lmkaykngdlay4zl1s3qz21r4&st=58065r4r&raw=1" 
  },
  { 
    id: "tables", 
    name: "Tables", 
    image: "https://www.dropbox.com/scl/fi/mnqg59875ecq38zjq081g/fjoyK0CcKuIzTCgA1EHkJ8CAxcQ.avif?rlkey=0cctqyiagogdmkvotp5r0ykk1&st=mhuz3qzi&raw=1" 
  },
  { 
    id: "decor", 
    name: "Decor", 
    image: "https://www.dropbox.com/scl/fi/34mr8mh4rv0ry8chsublc/sgHVwoMXdy8XPzr8xtuiFkQGw.avif?rlkey=6v4qvwivinvplepdo3fuw6asa&st=vqxbpovl&raw=1" 
  }
];

export const products = [
  {
    id: "arvo-chair",
    name: "Arvo Chair with Soft Cotton",
    category: "chairs",
    price: "INR 25,000",
    sku: "2343242343",
    description: "A sculpted dining chair in solid ash, designed for quiet presence and everyday use. Soft curves, tapered legs, and a hand-finished surface highlight the natural grain and thoughtful proportions.",
    specs: {
      dimensions: "H 76 cm × W 52 cm × D 49 cm",
      seatHeight: "45 cm",
      weight: "4.2 kg",
      material: "Solid European Oak",
      finish: "Natural matte oil",
      origin: "India, Kerala"
    },
    images: [
      "https://www.dropbox.com/scl/fi/tjhki0u48urxqflux9son/VBcisfOQM2PcoLANJ4vJTt9h5k.jpeg?rlkey=myghlfk1l06whoob405fu55qp&st=jku1tq5c&raw=1",
      "https://www.dropbox.com/scl/fi/ou6w8n79j320sut6yi3ec/CoLvkxdphKmnmD6a3z7Lj8XxQ.avif?rlkey=r9l86534rk7huskgtuhn2dros&st=3alq7u1r&raw=1",
      "https://www.dropbox.com/scl/fi/aqupkncpy9r7ao3aelbmf/9l5vq9WjHHXFHjfJBL45Vl0d0fM.webp?rlkey=c60ihtwunoz9hbcngtlfwc829&st=j5a4hi5a&raw=1",
      "https://www.dropbox.com/scl/fi/mu1iyfhl35zkzp5hycvkd/96Pu53IDQpkD9RRj3Hfn8Kmc.webp?rlkey=fknqbefjbmx62sjeq9u3b3bj6&st=c7nups5i&raw=1",
      "https://www.dropbox.com/scl/fi/pkzf3nxq0reh59uew734t/uGGhhCmrGR2HlPN3yVCm1XJvnE.webp?rlkey=pnp6iprrh8vpocksalsqfhll0&st=cdhy6y27&raw=1"
    ]
  },
  {
    id: "soft-cotton-sofa",
    name: "Soft Cotton Sofa",
    category: "sofas",
    price: "INR 85,000",
    sku: "2316544899",
    description: "Designed for modern living, the Soft Cotton Sofa combines deep comfort with a light, airy silhouette. Upholstered in premium organic cotton blend.",
    specs: {
      dimensions: "H 80 cm × W 220 cm × D 95 cm",
      seatHeight: "42 cm",
      weight: "65 kg",
      material: "Solid Pine Frame, Cotton Blend",
      finish: "Clear Lacquer Legs",
      origin: "India, Jaipur"
    },
    images: [
      "https://www.dropbox.com/scl/fi/ohgi8m5nvavi8wwt9278g/7LJ2A50HcMGjjkWfThNnPCLTvKc.avif?rlkey=70t4uwbwv4t5rhj869bh85sov&st=v4fbea75&raw=1",
      "https://www.dropbox.com/scl/fi/8hrdqco1599xa5n7ijhzq/Rkja9hyW7ZiXOEZmyjP69sKGW2w.avif?rlkey=zn85vtn1w7joitenu5nljtwbp&st=i3ltw4ci&raw=1",
      "https://www.dropbox.com/scl/fi/q0vj4erkneajvws5fi8hc/Kjzo9LYhFcNYlK8C1f3aSdwcQo.avif?rlkey=3b9jhxwmglgzg04ih78zoqe6k&st=mxvmxka7&raw=1",
      "https://www.dropbox.com/scl/fi/cg9klyh8ysk43pgqorc92/blXchEhk61s2CyD1so7yWA2eGmM.avif?rlkey=wci414gw1iorp2tmwremxgr10&st=i5x5esyg&raw=1"
    ]
  },
  {
    id: "oslo-lounge",
    name: "Oslo Lounge Chair",
    category: "chairs",
    price: "INR 18,500",
    sku: "8849201123",
    description: "A low-profile lounge chair featuring solid oak frame and natural linen upholstery. Perfect for reading corners and quiet spaces.",
    specs: {
      dimensions: "H 70 cm × W 68 cm × D 72 cm",
      seatHeight: "38 cm",
      weight: "12 kg",
      material: "White Oak, Linen",
      finish: "Soap Wash",
      origin: "India, Mysore"
    },
    images: [
      "https://www.dropbox.com/scl/fi/t4wcy676wmq5cwd3db2n4/PnlCIgQ9HEv0vRAQyfKsxrulO4g.avif?rlkey=50lrri2tzsqg37js77ug0c18z&st=zl4nbqki&raw=1",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503602642458-23211144584b?q=80&w=1200&auto=format&fit=crop"
    ]
  },
  {
    id: "nordic-bed",
    name: "Nordic Daybed",
    category: "beds",
    price: "INR 42,000",
    sku: "9938120044",
    description: "Minimalist daybed for versatile living spaces. Hand-finished ash wood with a firm, supportive mattress.",
    specs: {
      dimensions: "H 40 cm × W 200 cm × D 90 cm",
      seatHeight: "40 cm",
      weight: "35 kg",
      material: "Ash Wood, Wool",
      finish: "Matte Varnish",
      origin: "India, Jodhpur"
    },
    images: [
      "https://www.dropbox.com/scl/fi/sb4onomd07hik1z9ee30m/2f2EOLtslGI8rZ8ZTgAlGatL0c.avif?rlkey=1lmkaykngdlay4zl1s3qz21r4&st=58065r4r&raw=1",
      "https://images.unsplash.com/photo-1616594039964-40891a909d99?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522771753035-4a5042305a63?q=80&w=1200&auto=format&fit=crop"
    ]
  }
];
