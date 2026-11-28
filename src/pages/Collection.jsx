
import { useMemo, useState } from "react";

import {
    AppBar,
    Avatar,
    Box,
    Button,
    Chip,
    Container,
    Divider,
    IconButton,
    LinearProgress,
    MenuItem,
    Select,
    Stack,
    TextField,
    Toolbar,
    Typography,
} from "@mui/material";

import {
    Search,
    ShoppingBag,
    Bookmark,
    ExpandMore,
    GridView,
    ViewAgenda,
    ArrowBack,
    ArrowForward,
    West,
    East,
    Schedule,
    Close,
} from "@mui/icons-material";

const products = [
    {
        id: 1,
        name: "N°12 Oblique Wool Trench",
        price: 840,
        category: "Outerwear",
        edition: "Edition 04 • Zurich Edition",
        status: "4 Pieces Left",
        badge: ["Archival Restock", "Biella Wool • 480gsm"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD6aPDYavIawIq-dhSOndYeKa4gsF6pGkDBtIDwANL3EhD3iB612qUAJAq6GFWg2wouPNSy3KytPKudWjot2OYpNtbBgi8mgvuDz23YblJm8ojergOmySF4CYWZGYCn2iXesMgytFdeAOBilERkLzSJPus-dsLmwVmKw4_AG9sZMG-7RQgJD0hmUIMyN8QwNZuU6eLGrwXCCeOil_MrHg1FTfr3ZAMU9Sel6LgjaeM",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuD5a6wEMDlq9apNQLjG8oNQC8aI6dxfGRBrtY2srOnnz9kU2ek4AjxvZuCV2Xquu1I6_vx_mEc4jVoezjI65IxEdWmOqmG7-Zo8eZ7wjpMI4sBElyW4iOWBoyPk_2k9IcrTe7C_S0zC2pU8mmY3BKKgwm4lLofQRVe9QFSYhHQ7fHdjILqnZSmwxEPmRxchqbJmnGDHmgEM50yPPfQPq9xgBe93irIR_BYVRqnxotg",
        aspect: "aspect-[3/4]",
        span: "md:col-span-7",
        action: "Add to Bag",
        secondaryAction: "Inspect",
    },
    {
        id: 2,
        name: "Monolithic Travertine Incense Burner",
        price: 190,
        category: "Ceramics",
        edition: "Ceramics & Stone • Hand-Hewn",
        status: "Serialized N° 18/50",
        badge: ["Limited Run 50 Units"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAEXLKN5qeUa4yy70u9rY4lBMi6AFbP7dwxH5ga_FEP1eCDtqZRR2Fo60T7TAVPTe1n9AHOTtd1VwadJRypsV9n9bUKAaLLQsTp9unVTLwOnuQXYqODMrSKfoEGLOtb2I8TPhnPRUCrHLBq6PbitVsVl-yGPaRzWbzqmBf20EJKwkpRec04wWcdGSGn5b5xkkw9l83jqcGwSIIjEs4AGc_AmPf49QrAoW2KqblMa3U",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBbJZZOchdC19Pk2j8S-uIT639DnMaa2OyaNXk8wNDj5A_Njz7Iptqj_Ws71P_TyeDmITh1-tFtSYdY9KPYPYBIZnxXPk6ge0Z7U5Jqu3EWXjrtW83bZU00wUKRwwc5HAahP51dOb6UCf036DAMwzC7Zq5_6DVcAbGqLYjjD4ONBQOv1bPGtBsNwxi2R1Ub-Oohl5dtouY7Zvu1-gRo4_Wn3OVu3yuma9BIZz2LK-E",
        aspect: "aspect-square",
        span: "md:col-span-5 md:mt-16",
        action: "Acquire",
        secondaryAction: "Specs",
    },
    {
        id: 3,
        name: "Brushed Stainless Solitude Pitcher",
        price: 220,
        category: "Fine Objects",
        edition: "Fine Objects • 1.8L • Hand-Polished",
        status: "Ready to Dispatch",
        badge: ["Edition Atelier"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDrVeuv0177TsR6q62HYGL5Q37KRILwbT8AlFho0voo0mDoLv1_YxTmwIZ1fLbgj-5zXzKqly5UmI9hqCRWsDpgVxzP_MzH5R59tJkqblJDCTHnhG_FttP4hdlsCuU9T7jAWALW9tGnshhYa9YvEvypCG5eo5H3qJi29dVz1SCuiTIm8tiVA5aJCMoeH1JJb_1-Poe3QjUKR8US6Cxv4Om-CI6Q7cE1T8gjjqjlsEo",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCphFwWUbVqVB11Mrt0ykNoJkTN2IKMhY1NK91Si41S7XxcfCLkymv-zrGEwjNaNvhGG_uYzzmoI_APXHJ4hjhdNLlp8DYz9wVeHvVPuC0s9pNboXmnyYKkGaIeeWSey2FeWf691GXOrydpRcRcBNn8XIBk8pR0U8ANYuzOhE4BqsDiWrVmHr87OdglgJFOM0UH9ros__Rpu9NMFlO1JckeLagNvwGPE7V_lIvva74",
        aspect: "aspect-square",
        span: "md:col-span-5",
        action: "Add to Bag",
        secondaryAction: "Details",
    },
    {
        id: 4,
        name: "Koto Raw Silk Lounge Trousers",
        price: 460,
        category: "Outerwear",
        edition: "Tailoring • Kyoto Loom • Pure Silk",
        status: "Edition 04 Allocation",
        badge: ["Pre-Order • May Delivery"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBZbB8uhVTrbIRsAnq4XHMdC12WlWObDmBXJrJn-LSUPoN1nb1GzMWjlNjYePeCfLrENRNDmUfWValNociTXKUESKut2VQ9u2z4klC05fvanCpTbf7M-TUPe1umM5h6b0S5E7x9rsrxrae0KU86JIz64DwTOJbYaKGuYJU5wiuWAczzF_lyenLzNsCtng3af41OBsM2iG_Sz5LSHHLbu3Wp1APqoSJ6r4MIF_aIqVQ",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDoJ36jIHpoHshq-ZyUGzszURjvh4NpPmNAzg0U1EN7iZwHpxyPdcwrUT_X0uQSeF4OkruYt1R8RT98TofA28vJCXNISr1t-hGAPbTnvSuYjcsFXdVYfBZOX4x_bxm421aOecs3B9mXW3DjC30KP3mPNsd5r5mn6361ZAb2Q4k-CsLZ_fdEngLodpfWZqzZ5JCNmKa2T7ayRcIJY4p2-tTzWDRCDtZZPlgRrPHoJx8",
        aspect: "aspect-[3/4]",
        span: "md:col-span-7 md:-mt-12",
        action: "Reserve Size",
        secondaryAction: "Fit Guide",
    },
    {
        id: 5,
        name: "Forma Deconstructed Loafer",
        price: 580,
        category: "Footwear",
        edition: "Footwear • Civitanova Marche Workshop",
        status: "Sizes EU 39 – 46",
        badge: ["Archival Restock"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCHDPe6m7rEampdqsEhLr3DSaJhJvGMLkh7lzzrsTQgz7oPjKyB86VCQ7XtoyCB6SQBJ1Ucz6X1WXo_HKKQ8ahggCT2etvYOq91djgm6E1bGf5ed-hqNsPPTTWkNPVY-FHAhyuC03KLRd94tgeeN8LxWO6UVFZ-iAae_lbWpBbVD_ccIFgdKtGEZMF6WfczmFpS-fAj1Z8l8rT_jOpjTDQYj0IKhqIq9mevAlTcbvQ",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB3LCV7wCCODiaROpE-JKd5Py0hGr7-SwR64UbB0dPr4_esHDHkZy6AytsfMG2wHmRhGVrKnEb8d7kqRwaFvS4TrNu_5YSD2TLccXFEJ99cQrQ-Cj0xOe7wdrCxR79m1zwIjL7ac6oVLz1Jd0_y1dcNtDyRPJUsyLaSV9GuHFM51k8j084G8Wmb4E4OzbzoohKOfEcB6iqAh3yZEzP3sVwb7jbZ1rBE-ctUyx77ljo",
        aspect: "aspect-[4/5]",
        span: "md:col-span-6",
        action: "Select Size",
        secondaryAction: "View",
    },
    {
        id: 6,
        name: "Sculpted Alabaster Table Sconce",
        price: 710,
        category: "Fine Objects",
        edition: "Lighting • Aragon Veined Mineral",
        status: "Edition 11 of 50",
        badge: ["Limited Run 50 Units", "Spanish Alabaster"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBfKu419yWUQKYAUnS1OlvRDZy6yzgoBNz7TMOwMZEivaAxCCdF2GgvkwcizdQ_kWH7oaUMZ3VpAosxKsHlbVO3QQwzKyvJfXjHz2rH0X2QqupUy-On_acIuBjbpy7mHGzqRR5DflOnSuC7fDEFQ1bfJYESvO90Ok02Xja2c8bCIhBShy6mVCD4qtKYO4vR1BWxRpnLo4rmkhcMdCOdcwFancQZAyVawI_McXHPEKM",
        hoverImage:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuCLt0BfcusumXgHPbzXdq7uiAdzT4Z98OzdifcaaVs_QKKK1wl8iUmJOwDuW_vg_KCVqhb5xmgl8pPmSfMdDd5n-WoT1M658wkUkcSM_sDbEdqRoAygRkoHRS5TMo0_3uDUWRe6RK2FpDmLAHYVcMsl1PZ_3kCZSklBrIuGT0OTMza0EiipnJ8yjWiFy4mnsTWj5Qwj4z7eDCXfVqBcfNjjUD_8neg_hkQJ7ya6sLc",
        aspect: "aspect-[4/5]",
        span: "md:col-span-6",
        action: "Acquire",
        secondaryAction: "Lighting Specs",
    },
];

const categories = ["All"];

products.forEach((e) => {
    if (!categories.includes(e.category)) categories.push(e.category)
})


const lookbook = [
    {
        number: "01",
        title: "Layered Wool & Raw Silk Slub",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAJbpuB5yyxWTkyKhR5NQbuFMLIsZVaReO2ugw7ar32M7_vkrC1CIk4fETDMZahroErkA2pEKt8FN5-HlgROPHOW4b0VNJVGprc2_A17MyRJHA4A6K6OnD3CydLeEl4oo_0XdJLMFm-OOJelFbosYC55Dxxk-e2_u04HykywMqp9yy4ceXl9HPpgLpNQ29AFGSIJyAmLFvfDpipA0_X9JD0A0BcKyOfondDzz-lDZs",
    },
    {
        number: "02",
        title: "Tactile Mineral Stillness",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuABy7SKsKgZstd96PJVUG6TR5NWwbiu1ICLWul2-EOffP33HoYZKv5sGER6gA0QZmRFG7nxDiz8Zj00fZMROVNZ4BXo1_OE8QsmOfB77L3zbobPp73cZhTBLXNPs6PCn7kzI46c637D8qVeeQ6xlN8OfcOw41EA7mdHdt8nbDKg3qDSTBW-GVuDOy-5xXM49U23sfd__-y2FZXPmAQk9GilHu0fpyTlXU4nLjZ6EDg",
    },
    {
        number: "03",
        title: "Cordwainer Craft • Marche",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAhAlR6B7O-WouxDLr8NJc246JLnHyjWnPz7CBVWPZpC-LtSWZlfcak33eZ7bhVUoDFNRPh-NIo8KrfOa78V07psRb7ZBMl6wMsmxgYvr9pBWK3Jyvyqp7fk_LdlO-pSPO6QC3_K6e8wxs0xY00dMWb4VO6Rh15lZmEIXGGuVIe80PCzbFZchW-J-dZ382jne6FjHqJx6fDWJaSwr6z9KFhaeHtnDTcfiPDcqVhDZo",
    },
];

// Reusable typography
function Eyebrow({ children, color = "text-muted-foreground" }) {
    return (
        <Typography
            className={`font-label-sm text-label-sm uppercase tracking-[0.15em] ${color}`}
        >
            {children}
        </Typography>
    );
}

// Reusable product card
function ProductCard({ product, onAdd, isWishlisted, onWishlist }) {
    return (
        <Box
            component="article"
            className={`group relative flex flex-col rounded-xl bg-muted p-6 lg:p-8 transition-all duration-300 hover:shadow-xl ${product.span}`}
        >
            <Box className={`relative w-full ${product.aspect} overflow-hidden rounded-lg bg-taupe-light`}>
                {/* Product badges */}
                <Stack className="absolute left-4 top-4 z-20 gap-2">
                    {product.badge.map((badge, index) => (
                        <Chip
                            key={badge}
                            label={badge}
                            size="small"
                            className={`w-fit rounded-full font-label-sm text-label-sm uppercase tracking-wider shadow-sm ${index === 0 && product.id === 6
                                    ? "bg-secondary text-white"
                                    : "bg-card text-primary"
                                }`}
                        />
                    ))}
                </Stack>

                {/* Wishlist */}
                <IconButton
                    aria-label="Toggle wishlist"
                    onClick={() => onWishlist(product.id)}
                    className="!absolute right-4 top-4 z-20 !bg-card/90 !text-primary shadow-sm backdrop-blur-md hover:!text-secondary"
                >
                    <Bookmark
                        fontSize="small"
                        className={isWishlisted ? "!fill-secondary !text-secondary" : ""}
                    />
                </IconButton>

                {/* Primary image */}
                <Box
                    component="img"
                    src={product.image}
                    alt={product.name}
                    className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 group-hover:opacity-0"
                />

                {/* Hover image */}
                <Box
                    component="img"
                    src={product.hoverImage}
                    alt={`${product.name} detail`}
                    className="absolute inset-0 h-full w-full scale-100 object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />

                {/* Hover actions */}
                <Box className="absolute inset-x-6 bottom-6 z-20 flex translate-y-4 gap-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Button
                        onClick={() => onAdd(product)}
                        startIcon={<ShoppingBag />}
                        className="!h-12 !flex-1 !rounded-lg !bg-primary !font-label-md !text-label-md !font-semibold !uppercase !tracking-wider !text-primary-foreground hover:!bg-secondary"
                    >
                        {product.action}
                    </Button>

                    <Button
                        variant="contained"
                        className="!h-12 !rounded-lg !bg-card !px-4 !font-label-md !text-label-md !uppercase !text-primary hover:!bg-accent"
                    >
                        {product.secondaryAction}
                    </Button>
                </Box>
            </Box>

            {/* Product information */}
            <Stack className="mt-6 gap-2">
                <Box className="flex items-baseline justify-between gap-3">
                    <Typography className="font-display text-xl font-medium tracking-tight text-primary">
                        {product.name}
                    </Typography>

                    <Typography className="shrink-0 text-lg font-semibold text-primary">
                        ${product.price}
                    </Typography>
                </Box>

                <Box className="flex flex-wrap items-center justify-between gap-2">
                    <Eyebrow>{product.edition}</Eyebrow>

                    <Typography className="text-xs font-medium text-secondary">
                        {product.status}
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
}

const spanOrder = [
    "md:col-span-7",
    "md:col-span-5 md:mt-16",
    "md:col-span-5",
    "md:col-span-7 md:-mt-12",
    "md:col-span-6",
    "md:col-span-6"
]
export default function Collection() {
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("featured");
    const [view, setView] = useState("grid");
    const [wishlist, setWishlist] = useState([]);
    const [cart, setCart] = useState(3);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [email, setEmail] = useState("");
    const [lookIndex, setLookIndex] = useState(0);
    const [pageState, setPageState
    ] = useState({
        current: 1,
        total:3
        })    


    // Filter and sort products
    const filteredProducts = useMemo(() => {
        let result = products.filter((product) => {
            const matchesCategory =
                category === "All" || product.category === category;

            const matchesSearch = product.name
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

            return matchesCategory && matchesSearch;
        });

        if (sort === "price-asc") {
            result.sort((a, b) => a.price - b.price);
        }

        if (sort === "price-desc") {
            result.sort((a, b) => b.price - a.price);
        }

        result = result.map((r, i) => ({...r, span: spanOrder[(i % result.length)]})) // for mantaning UI consistancy
        

        return result
    }, [category, sort, searchQuery]);

    const handleAddToBag = () => {
        setCart((previous) => previous + 1);
    };

    const handleWishlist = (id) => {
        setWishlist((previous) =>
            previous.includes(id)
                ? previous.filter((item) => item !== id)
                : [...previous, id]
        );
    };

    const visibleLooks = [
        lookbook[lookIndex % lookbook.length],
        lookbook[(lookIndex + 1) % lookbook.length],
        lookbook[(lookIndex + 2) % lookbook.length],
    ];

    return (
        <Box className="min-h-screen overflow-hidden bg-background font-sans text-primary">
            {/* HEADER */}
            <AppBar
                position="sticky"
                elevation={0}
                className="!bg-background/90 !text-primary !shadow-[0_1px_8px_rgba(0,0,0,0.03)] !backdrop-blur-xl"
            >
                {/* Announcement */}
                <Box className="bg-muted py-2 text-center">
                    <Typography className="font-label-sm text-label-sm uppercase tracking-widest text-muted-foreground">
                        Complimentary express courier delivery worldwide • New drop:
                        Edition N°04
                    </Typography>
                </Box>

                <Container maxWidth={false} className="!max-w-[1680px]">
                    <Toolbar className="!min-h-20 !justify-between !gap-4 !px-0">
                        {/* Logo and navigation */}
                        <Stack direction="row" alignItems="center" className="gap-8">
                            <Stack
                                direction="row"
                                alignItems="center"
                                className="gap-2"
                            >
                                <Typography className="font-display text-2xl font-semibold tracking-widest">
                                    ATELIER
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                className="hidden items-center gap-8 lg:flex"
                            >
                                <Button className="!rounded-none !border-b !border-primary !px-0 !py-2 !font-label-md !text-label-md !font-semibold !uppercase !tracking-wider !text-primary">
                                    Collection
                                </Button>

                                {["Exhibits", "Archive"].map((item) => (
                                    <Button
                                        key={item}
                                        className="!px-0 !font-label-md !text-label-md !uppercase !tracking-wider !text-muted-foreground hover:!text-primary"
                                    >
                                        {item}
                                    </Button>
                                ))}
                            </Stack>
                        </Stack>

                        {/* Header actions */}
                        <Stack direction="row" alignItems="center" className="gap-2">
                            <Button
                                onClick={() => setSearchOpen(!searchOpen)}
                                startIcon={searchOpen ? <Close /> : <Search />}
                                className="!font-label-md !text-label-md !uppercase !text-muted-foreground"
                            >
                                <Box className="hidden sm:block">
                                    {searchOpen ? "Close" : "Search"}
                                </Box>
                            </Button>

                            <Button
                                startIcon={<ShoppingBag />}
                                className="!rounded-full !bg-muted !px-3 !text-primary"
                            >
                                {cart}
                            </Button>

                            <Avatar
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn9uLxND_8nGsvMQ621-4xd307EIYr0LDUpVLjCFt4CbH8aOAIxYDiOeSreVFoZ-6_nfZfkP7xkG5yMIyuLPuVUDgOHwaN1suGb_Mhy6xMg1A12PiUTY8np7QwKg4Q5Dvfy7IAkBR5TIE8tgyaw6aqfyb39OEjKwtbkEcYOw1dhcmzvBBBo416H-I5WnVRPgiFFbLCgHKIdtfksOdaO1YM83HzkmE_A6DNNuGrZLE"
                                className="!h-8 !w-8"
                            />
                        </Stack>
                    </Toolbar>
                </Container>

                {searchOpen && (
                    <Container maxWidth={false} className="!max-w-[1680px] !pb-4">
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Search the collection..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </Container>
                )}
            </AppBar>

            {/* MAIN */}
            <Box component="main">
                {/* HERO / COLLECTION INTRO */}
                <Container
                    maxWidth={false}
                    className="!max-w-[1680px] !px-6 !pb-12 !pt-8 lg:!px-16"
                >
                    <Stack className="gap-6">
                        {/* Breadcrumb */}
                        <Box className="flex flex-wrap items-center justify-between gap-4">
                            <Stack direction="row" alignItems="center" className="gap-3">
                                <Box className="h-2 w-2 rounded-full bg-secondary" />

                                <Eyebrow>THE COMPLETE ARCHIVE / EDITION 04</Eyebrow>

                                <Typography className="text-xs text-muted-foreground">
                                    /
                                </Typography>

                                <Eyebrow color="text-secondary">
                                    GLOBAL RELEASE
                                </Eyebrow>
                            </Stack>

                            <Typography className="text-sm text-muted-foreground">
                                Showing{" "}
                                <strong className="text-primary">
                                    {filteredProducts.length} Works
                                </strong>{" "}
                                of 68 Archival Pieces
                            </Typography>
                        </Box>

                        {/* Main heading */}
                        <Box className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
                            <Box>
                                <Typography
                                    component="h1"
                                    className="font-display text-4xl font-normal leading-tight tracking-tight text-primary md:text-6xl"
                                >
                                    Curated Works{" "}
                                    <Box
                                        component="span"
                                        className="italic text-muted-foreground"
                                    >
                                        & Solitary Objects
                                    </Box>
                                </Typography>

                                <Typography className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
                                    A seasonal cadence of bespoke tailoring, architectural
                                    ceramics, and limited tactile editions forged across
                                    ateliers in Kyoto, Biella, and Zurich.
                                </Typography>
                            </Box>

                            <Stack className="hidden text-right xl:flex">
                                <Eyebrow>Salon Dispatch Ledger</Eyebrow>
                                <Typography className="text-sm font-medium">
                                    Vol. IV • Sequence 2025.1
                                </Typography>
                            </Stack>
                        </Box>

                        {/* FILTER CONTROLS */}
                        <Box className="flex flex-col justify-between gap-4 rounded-xl bg-muted p-4 shadow-sm md:flex-row md:items-center  md:p-6">
                            <Stack
                                direction="row"
                                className="gap-2 overflow-hidden md:flex flex-wrap justify-center pb-2 md:pb-0"
                            >
                                {categories.map((item) => (
                                    <Button
                                        key={item}
                                        onClick={() => setCategory(item)}
                                        className={`!shrink-0 !rounded-full !px-4 !py-2 !font-label-md !text-label-md !uppercase !tracking-wider ${category === item
                                                ? "!bg-primary !text-primary-foreground"
                                                : "!bg-card !text-primary hover:!bg-primary hover:!text-primary-foreground"
                                            }`}
                                    >
                                        {item}
                                        {item === "All"
                                            ? " (68)"
                                            : ` (${products.filter((p) => p.category === item).length})`}
                                    </Button>
                                ))}
                            </Stack>

                            {/* Sort and view */}
                            <Stack
                                direction="row"
                                alignItems="center"
                                className="gap-4 self-end md:self-auto flex items-center"
                            >
                                <Typography className="hidden text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:block">
                                    Sort:
                                </Typography>

                                <Select
                                    size="small"
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    displayEmpty
                                    MenuProps={{
                                        PaperProps: {
                                            sx: {
                                                mt: 1,
                                                bgcolor: "#1C1C1C",
                                                color: "#FAF9F5",
                                                border: "1px solid #35332F",
                                                borderRadius: "10px",
                                                boxShadow: "0 12px 35px rgba(0,0,0,0.4)",
                                                "&.MuiMenuItem-root": {
                                                    fontSize: "0.8rem",
                                                    py: 1.2,
                                                    px: 2,
                                                    transition: "all 0.2s ease",
                                                    "&:hover": {
                                                        bgcolor: "#30251F",
                                                        color: "#E58A65",
                                                    },
                                                    "&.Mui-selected": {
                                                        bgcolor: "#38271F",
                                                        color: "#E58A65",
                                                        "&:hover": {
                                                            bgcolor: "#453027",
                                                        },
                                                    },
                                                },
                                            },
                                        },
                                    }}
                                    sx={{
                                        minWidth: 170,
                                        bgcolor: "#1C1C1C",
                                        color: "#FAF9F5",
                                        borderRadius: "8px",
                                        fontSize: "0.8rem",

                                        "& .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#35332F",
                                        },
                                        "&:hover .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#8A8477",
                                        },
                                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                            borderColor: "#C85A32",
                                            borderWidth: "1px",
                                        },
                                        "& .MuiSvgIcon-root": {
                                            color: "#C85A32",
                                        },
                                    }}
                                >
                                    <MenuItem value="featured">Featured Works</MenuItem>
                                    <MenuItem value="price-asc">Price: Ascending</MenuItem>
                                    <MenuItem value="price-desc">Price: Descending</MenuItem>
                                    <MenuItem value="rarity">Rarity • Limited Run</MenuItem>
                                </Select>

                                <Stack
                                    direction="row"
                                    className="rounded-lg bg-card p-1"
                                >
                                    <IconButton
                                        onClick={() => setView("grid")}
                                        className={`!rounded-lg !p-2 ${view === "grid"
                                                ? "!bg-primary !text-primary-foreground"
                                                : "!text-muted-foreground !bg-muted"
                                            }`}
                                        title="Gallery Matrix"
                                    >
                                        <GridView fontSize="small" />
                                    </IconButton>

                                    <IconButton
                                        onClick={() => setView("editorial")}
                                        className={`!rounded-lg !p-2 ${view === "editorial"
                                            ? "!bg-primary !text-primary-foreground"
                                            : "!text-muted-foreground !bg-muted"
                                            }`}
                                        title="Editorial Lookbook"
                                    >
                                        <ViewAgenda fontSize="small" />
                                    </IconButton>
                                </Stack>
                            </Stack>
                        </Box>
                    </Stack>
                </Container>

                {/* PRODUCT MATRIX */}
                <Container
                    maxWidth={false}
                    className="!max-w-[1680px] !px-6 !py-4 lg:!px-16"
                >
                    <Box
                        className={`grid grid-cols-1 items-start gap-8 lg:gap-12 ${view === "grid"
                                ? "md:grid-cols-12"
                                : "mx-auto max-w-4xl grid-cols-1"
                            }`}
                    >
                        {filteredProducts.map((product, index) => (
                            <ProductCard
                                key={product.id}
                                product={{
                                    ...product,
                                    span:
                                        view === "grid"
                                            ? product.span
                                            : "col-span-1",
                                }}
                                onAdd={handleAddToBag}
                                isWishlisted={wishlist.includes(product.id)}
                                onWishlist={handleWishlist}
                            />
                        ))}

                        {filteredProducts.length === 0 && (
                            <Box className="col-span-full py-20 text-center">
                                <Typography className="font-display text-3xl">
                                    No works found
                                </Typography>
                                <Typography className="mt-2 text-sm text-muted-foreground">
                                    Try another search or category.
                                </Typography>
                                <Button
                                    onClick={() => {
                                        setCategory("All");
                                        setSearchQuery("");
                                    }}
                                    className="!mt-4 !text-secondary"
                                >
                                    Clear filters
                                </Button>
                            </Box>
                        )}

                        {/* EDITORIAL MANIFESTO */}
                        <Box className="col-span-full my-4 flex flex-col items-center justify-between gap-8 rounded-2xl bg-taupe-light p-8 shadow-sm lg:flex-row lg:p-12">
                            <Box className="max-w-2xl">
                                <Eyebrow color="text-secondary">
                                    Curation Manifesto
                                </Eyebrow>

                                <Typography className="mt-2 font-display text-3xl italic leading-tight text-primary lg:text-5xl">
                                    “Each piece is manufactured in singular atelier runs. We
                                    produce no excess; we archive what endures.”
                                </Typography>

                                <Typography className="mt-4 text-sm text-muted-foreground">
                                    Certified carbon-neutral freight from our artisan
                                    cooperativa in Tuscany to your private sanctuary.
                                </Typography>
                            </Box>

                            <Box className="w-full min-w-60 rounded-xl bg-card p-6 shadow-sm lg:max-w-xs">
                                <Box className="mb-4 flex justify-between">
                                    <Eyebrow>Allocation Meter</Eyebrow>
                                    <Typography className="text-sm font-semibold">
                                        74% Claimed
                                    </Typography>
                                </Box>

                                <LinearProgress
                                    variant="determinate"
                                    value={74}
                                    className="!h-1.5 !rounded-full !bg-muted"
                                    sx={{
                                        "& .MuiLinearProgress-bar": {
                                            backgroundColor: "#C85A32",
                                        },
                                    }}
                                />

                                <Eyebrow color="text-muted-foreground">
                                    Batch 04 concludes April 14
                                </Eyebrow>
                            </Box>
                        </Box>
                    </Box>
                </Container>

                {/* LOOKBOOK */}
                <Container
                    maxWidth={false}
                    className="!max-w-[1680px] !px-6 !py-12 lg:!px-16"
                >
                    <Box className="rounded-2xl bg-muted p-8 lg:p-12">
                        <Box className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <Box>
                                <Eyebrow color="text-secondary">
                                    Atelier Study 04
                                </Eyebrow>
                                <Typography className="mt-1 font-display text-3xl font-medium">
                                    In Situ: The Winter Solarium
                                </Typography>
                            </Box>

                            <Stack direction="row" className="gap-3">
                                <IconButton
                                    onClick={() =>
                                        setLookIndex(
                                            (previous) =>
                                                (previous - 1 + lookbook.length) %
                                                lookbook.length
                                        )
                                    }
                                    className="!bg-card hover:!bg-primary hover:!text-white"
                                    aria-label="Previous lookbook entry"
                                >
                                    <ArrowBack />
                                </IconButton>

                                <IconButton
                                    onClick={() =>
                                        setLookIndex(
                                            (previous) =>
                                                (previous + 1) % lookbook.length
                                        )
                                    }
                                    className="!bg-card hover:!bg-primary hover:!text-white"
                                    aria-label="Next lookbook entry"
                                >
                                    <ArrowForward />
                                </IconButton>
                            </Stack>
                        </Box>

                        <Box className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                            {visibleLooks.map((look) => (
                                <Box
                                    key={look.number}
                                    className="group relative aspect-[4/5] overflow-hidden rounded-xl"
                                >
                                    <Box
                                        component="img"
                                        src={look.image}
                                        alt={look.title}
                                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <Box className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 text-white">
                                        <Eyebrow color="text-white">
                                            Look {look.number}
                                        </Eyebrow>

                                        <Typography className="font-display text-xl">
                                            {look.title}
                                        </Typography>

                                        <Button className="!mt-2 !w-fit !px-0 !text-xs !uppercase !tracking-wider !text-white underline underline-offset-4">
                                            Examine Assemblage →
                                        </Button>
                                    </Box>
                                </Box>
                            ))}
                        </Box>
                    </Box>
                </Container>

                {/* PAGINATION */}
                <Container
                    maxWidth={false}
                    className="!max-w-[1680px] !px-6 !py-12 lg:!px-16"
                >
                    <Box className="flex flex-col items-center justify-between gap-6 rounded-xl bg-muted px-8 py-6 sm:flex-row">
                        <Button
                            disabled
                            startIcon={<West />}
                            className="!font-label-md !text-label-md !uppercase !tracking-wider"
                        >
                            Previous Edition
                        </Button>

                        <Stack direction="row" alignItems="center" className="gap-6">
                            <Typography className="font-display text-xl font-medium tracking-widest">
                                PAGE <Box component="span" className="text-secondary">{String(pageState.current).padStart(2, "0")}</Box> / {String(pageState.total).padStart(2, "0") }
                            </Typography>

                            <Stack direction="row" className="hidden gap-2 md:flex">
                                <Box className="h-2 w-2 rounded-full bg-secondary" />
                                <Box className="h-2 w-2 rounded-full bg-border" />
                                <Box className="h-2 w-2 rounded-full bg-border" />
                            </Stack>
                        </Stack>

                        <Button
                            endIcon={<East />}
                            onClick={()=>{if(pageState.current !== pageState.total) setPageState((e)=>({...e,current:e.current + 1}))}}
                            className="!font-label-md !text-label-md !uppercase !tracking-wider !text-primary hover:!text-secondary"
                        >
                            Subsequent 24 Works
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* FOOTER */}
            <Box component="footer" className="mt-14 bg-muted">
                <Container
                    maxWidth={false}
                    className="!max-w-[1680px] !px-6 !py-14 lg:!px-16"
                >
                    <Box className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
                        {/* Brand */}
                        <Stack className="gap-4 md:col-span-5">
                            <Typography className="font-display text-3xl font-semibold">
                                ATELIER
                            </Typography>

                            <Typography className="max-w-md text-sm leading-6 text-muted-foreground">
                                A digital salon dedicated to tactile luxury, collectible
                                design, and archival editions. Published bi-annually with
                                global atelier distribution.
                            </Typography>

                            <Box className="pt-2">
                                <Eyebrow>Dispatch Journal</Eyebrow>

                                <Stack
                                    direction="row"
                                    className="mt-3 max-w-md gap-2"
                                >
                                    <TextField
                                        fullWidth
                                        size="small"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your correspondence email"
                                        className="!bg-card"
                                    />

                                    <Button
                                        onClick={() => {
                                            if (email.includes("@")) {
                                                alert("Thank you for subscribing!");
                                                setEmail("");
                                            }
                                        }}
                                        className="!shrink-0 !bg-primary !px-4 !text-xs !uppercase !tracking-wider !text-white hover:!bg-secondary"
                                    >
                                        Subscribe
                                    </Button>
                                </Stack>
                            </Box>
                        </Stack>

                        {/* Footer navigation */}
                        <Stack className="gap-4 md:col-span-2">
                            <Eyebrow color="text-primary">Curation</Eyebrow>
                            {[
                                "Haute Joaillerie",
                                "Architectural Objects",
                                "Editions N°01–N°04",
                                "Monographs",
                            ].map((item) => (
                                <Typography
                                    key={item}
                                    className="cursor-pointer text-sm text-muted-foreground hover:text-primary"
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Stack>

                        <Stack className="gap-4 md:col-span-2">
                            <Eyebrow color="text-primary">Concierge</Eyebrow>
                            {[
                                "Courier & Delivery",
                                "White-Glove Assembly",
                                "Certificate of Origin",
                                "Private Viewing",
                            ].map((item) => (
                                <Typography
                                    key={item}
                                    className="cursor-pointer text-sm text-muted-foreground hover:text-primary"
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Stack>

                        <Stack className="gap-4 md:col-span-3">
                            <Eyebrow color="text-primary">Commitment</Eyebrow>
                            <Typography className="text-sm leading-6 text-muted-foreground">
                                Our environmental ledger tracks closed-loop material
                                cycles, carbon-neutral artisan freight, and single-estate
                                mineral provenance.
                            </Typography>

                            <Typography className="cursor-pointer text-xs font-semibold uppercase tracking-wider underline underline-offset-4 hover:text-secondary">
                                Review 2024 Ledger →
                            </Typography>
                        </Stack>
                    </Box>

                    <Divider className="!my-10 !border-border" />

                    {/* Copyright */}
                    <Box className="flex flex-col items-center justify-between gap-5 md:flex-row">
                        <Eyebrow>
                            © 2025 ATELIER EDITIONS LLC. ALL RIGHTS RESERVED.
                        </Eyebrow>

                        <Stack
                            direction="row"
                            className="flex-wrap justify-center gap-6"
                        >
                            {["PARIS", "KYOTO", "ZÜRICH", "NEW YORK"].map((city) => (
                                <Eyebrow key={city}>{city}</Eyebrow>
                            ))}
                        </Stack>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}
