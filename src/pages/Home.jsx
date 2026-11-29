

import {
    AppBar,
    Toolbar,
    Box,
    Container,
    Button,
    IconButton,
    Card,
    CardMedia,
    CardContent,
    Chip,
    Typography,
    TextField,
    MenuItem,
    Select,
    InputAdornment,
    Divider,
} from "@mui/material";

import {
    Search,
    ShoppingBagOutlined,
    ExpandMore,
    ArrowForward,
    MenuBookOutlined,
    ChevronLeft,
    ChevronRight,
    Architecture,
    LocationOnOutlined,
    Close,
    CheckCircleOutlined,
    Sunny,
} from "@mui/icons-material";
import { ROUTES } from "../constants/routes.constant";
import { useNavigate } from "react-router";
import { useTheme } from "../hooks/useTheme";
import { BsMoon } from "react-icons/bs";

// Product data
const products = [
    {
        number: "01 / 04",
        name: "Brutalist Ceramic Vessel",
        category: "Sculptural Homeware",
        price: "€ 1,180",
        status: "Edition of 24",
        description:
            "Hand-thrown in Shigaraki using raw, unrefined stoneware infused with feldspar crystals. High-temperature reduction fired over 72 hours.",
        specification: "Weight: 4.8kg • Signed",
        action: "Acquire",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB8VV0heUo2GOub-vfVJJnrWCb3nxXuSF8n11TeJtj-Je-p5cxuNYdS-r-LmAVZjf7QmU958Ww9WiGrCZFoLYPzOceu2pRMYh1G5t0x5H-p9J06xu_Q8psRC1VxU5VdunQihc-0Owqvnl621ORt6Yo1hh_Gm89Y7hx0d2_Vxblzvbr8la0S6fyolQI_rmG9LrcwIOUxMeGCng6tPYeL6QyLmUw52ba478wQCGiLZ_o",
    },
    {
        number: "02 / 04",
        name: "Heavyweight Wool Overcoat",
        category: "Sartorial Object",
        price: "€ 2,890",
        status: "Bespoke Order",
        description:
            "Woven from 840gsm virgin Scottish Cheviot fleece. Unlined, with bound interior seams, genuine horn toggles, and an exaggerated architectural collar.",
        specification: "Sizing: I • II • III • IV",
        action: "Configure",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB2vcuScccyphhNlEJdIiF2KtrhN2lcxjrfsEj5TVrFyEvBZlX5RE5Rec9qR2mcvoFUvh_dFulw6LZKFuqwWNtxjIQFJcnWT2dEu-BiSNW7tLUWTzBkssm526muWUtyJX_y9lf--kkOdWU3NQ5pzhgiEqjK6kPRImvaYAu3zmL1krAdxoPTjfm_LOz9izTtyYhOvy9cDmWJufA4YC_4SJzziUe-HdflowJZkBRLmtg",
    },
    {
        number: "03 / 04",
        name: "Brushed Brass Table Lamp",
        category: "Tactile Luminaire",
        price: "€ 1,640",
        status: "Restock Limited",
        description:
            "Milled from solid untreated alloy 260 brass. Develops a distinct living patina through daily touch. Integrated analog step rotary dimmer.",
        specification: "LED 2400K • 12W Dim-to-Warm",
        action: "Acquire",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBqP7M5qs46Fs7yTRNSR5Ub4ewAEXSnnPfrbMCJco6ToII_PIZuCzal7cyEvP86_oA3O5w8AGbzDZKGxtkIzHjGDRmD7RicKO2O7CYVRaEpqo3ht4o4QYGiIHDR7aI-zlng2P7ZNb9x5PYQKHXy3z2pA5I6gwbpyupeODsnx9agsX_38D9FHoS3AmtYXE0ysObn2VFz725kFplfojtP8dXX2Y9wnYdhGnrV6ne6vbM",
    },
];

// Material data
const materials = [
    {
        location: "Tivoli Quarry, IT",
        category: "Mineral Structure",
        name: "Raw Travertine",
        description:
            "Sedimentary calcium carbonate featuring deliberate unfilled natural voids. Honed with dry diamond blades without artificial wax sealing.",
        specs: ["Porosity: High", "Mohs: 3.5"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA9neeKslZuFJ3i0TzDywJbMsE0WDnvYSjPOXjcUEZXFncM9_f6wkxeTnG6QRD10-upsA2FaK8UAMsQiQ5VhBiqn0qoNwTd2H0Tutao5DHvDndVNUfkzfuK-LJmbt4A9nzkk0Ef7Z969q5sLMhICiI6m1xMIbuTu7CYp3auuvh1sMQXPSb7wb9i8BGJBp0z7Yt5815BbUQcQPDr97D-noGZ-cwjP_nv6oQWgKvdJV0",
    },
    {
        location: "Kojima Mills, JP",
        category: "Organic Fiber",
        name: "Japanese Selvedge",
        description:
            "Spun on vintage 1950s narrow shuttle looms at low tension. Raw, unsanforized cotton dyed seven times in botanical indigo vats.",
        specs: ["Density: 16.5oz", "Pure Botanical"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuC9PiM1d7VPfK-d-jbVEm4ScJT-Ml7fm3oLVQf7SqRFm-9PIzBvS8wsZSDb1LT3577Q-p4RSOQ5lIXenRBlhqzu3PoZ59sRolD7Gj4P1eWwUwPp-rTcKzr-VCBT2hofUuAVj5YTcAfq3rQO8_w7xPvZ9_xDVxMY9tF-NAb1-neYndfRGO85RyFiedAUR4D0tS4hAVxUecd3yQ1tAPEWGRmoFc7rCyxsRm_HFGk-jd0",
    },
    {
        location: "Morioka Foundry, JP",
        category: "Ferrous Metallurgy",
        name: "Cast Iron (Nambu)",
        description:
            "Sand-mold casting yielding a pebble-grained, non-reflective exterior. Seasoned with natural camellia oil in high-heat charcoal kilns.",
        specs: ["Finish: Urushi Baked", "Density: 7.2g/cm³"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAUXPJUpIT8ZUvxlbqiZHnoytMGKN5NzWWfoi5h4ChhMpVIY9FVQ4cMGVXMv_qoxlmroncJQPab9MA-x9rg-3wC4EytaTuzaRX3UYJUo_M-QIkoWQj_UxduO4hQmBGvScOxaVajhkqkFBLfAWZ9QWp5rvLd3U6szfh8_bFcRaDGZ4ISnkPksAgUATathmcpgVFXnjw4NYQovo6lboEKgT5iz-ObnBcqkxFyNynzhio",
    },
    {
        location: "Spessart Forest, DE",
        category: "Slow Growth Timber",
        name: "Untreated Oak",
        description:
            "Harvested from sustainable reserves. Air-dried for four winters. Finished exclusively with organic bee propolis balm.",
        specs: ["Grain: Quarter-Sawn", "Moisture: 7.8%"],
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDiJJhbP4fFHErR5RoJQqNv2VpPCZQ3wmUIeNucaniVcFuUxd5Kltwxgb0_TW0nAy8wRTRTnZCrkQ_feEqTY4XYP4bv31O3mZJ6jn_nkzEw-BJVrp6QlmSapN7rnifHaicJEYkb5MAsMRn2a8yHvo_i65NbxhVFoemzx9_iKLnENsBFDqmLy7EcxhmftT0AMvEXEdB2bEmocLAGQP5DMBm8kO8-_WY9JYwd9RfNgRc",
    },
];

// Reusable section heading
function SectionHeading({ label, title, description }) {
    return (
        <Box className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Box>
                <Typography className="!font-label-sm !text-label-sm !uppercase !tracking-widest !text-secondary !font-semibold">
                    {label}
                </Typography>

                <Typography className="!font-display !text-4xl md:!text-display-lg !text-primary !mt-2">
                    {title}
                </Typography>
            </Box>

            {description && (
                <Typography className="!font-sans !text-body-sm !text-muted-foreground max-w-md">
                    {description}
                </Typography>
            )}
        </Box>
    );
}

// Header
function Header() {
    const navigate = useNavigate()
    const { theme, toggleTheme } = useTheme()
    console.log("theme :",theme)
    return (
        <AppBar
            position="sticky"
            elevation={0}
            className="!bg-background/95 !text-foreground !shadow-sm !backdrop-blur-xl"
        >
            <Box className="bg-muted py-2 text-center">
                <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                    Complimentary express courier delivery worldwide • New drop: Edition N°04
                </Typography>
            </Box>

            <Container maxWidth={false} className="!max-w-[1680px]">
                <Toolbar className="!min-h-20 !px-0 !flex !justify-between">
                    <Box className="flex items-center gap-8">
                        <Typography className="!font-display !text-2xl !font-semibold !tracking-wider !text-primary">
                            ATELIER
                        </Typography>

                        <Box className="hidden lg:flex items-center gap-8">
                            {[{name:"Collection",path:ROUTES.COLLECTION}].map(({name,path}) => (
                                <Button
                                    key={name}
                                    onClick={()=>navigate(path)}
                                    className="!font-sans !text-label-md !uppercase !tracking-wider !text-muted-foreground hover:!text-secondary"
                                >
                                    {name}
                                </Button>
                            ))}
                        </Box>
                    </Box>

                    <Box className="flex items-center gap-2">
                        <Button
                            startIcon={<Search />}
                            className="!text-muted-foreground !font-sans !text-label-md !uppercase"
                        >
                            <span className="hidden sm:inline">Search</span>
                        </Button>

                        <IconButton className="!bg-muted !text-primary" onClick={toggleTheme}>
                            {theme === "dark" ? <BsMoon /> : <Sunny />
                            }
                        </IconButton>

                        <IconButton className="!bg-muted !text-primary">
                            <ShoppingBagOutlined />
                        </IconButton>

                        <Typography className="!text-label-sm !text-primary">3</Typography>

                        <IconButton className="!text-primary">
                            <ExpandMore />
                        </IconButton>
                    </Box>
                </Toolbar>
            </Container>
        </AppBar>
    );
}

// Hero
function HeroSection() {
    return (
        <Box className="relative overflow-hidden bg-background py-10 md:py-20">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <Box className="flex flex-wrap justify-between items-center gap-3 mb-10">
                    <Box className="flex items-center gap-2">
                        <Box className="w-2 h-2 rounded-full bg-secondary" />
                        <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                            Archival Edition • N°04 Spring Release
                        </Typography>
                    </Box>

                    <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                        <LocationOnOutlined className="!text-sm !align-middle" />
                        48.8566° N, 2.3522° E • Paris Atelier
                    </Typography>
                </Box>

                <Box className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <Box className="lg:col-span-7 flex flex-col justify-between gap-10">
                        <Box>
                            <Chip
                                label="Curated Monograph N°04 — Available in Limited Run (120 units)"
                                className="!bg-muted !text-secondary !font-sans !text-label-sm !mb-8"
                            />

                            <Typography
                                component="h1"
                                className="!font-display !text-5xl md:!text-display-xl !leading-[0.98] !font-normal !tracking-tight !text-primary"
                            >
                                Architectural{" "}
                                <span className="italic text-secondary">forms</span> for the
                                contemporary human.
                            </Typography>

                            <Typography className="!font-sans !text-body-lg !text-muted-foreground !max-w-xl !mt-8">
                                Every edition originates from singular blocks of unpolished
                                travertine, raw unbleached natural wool, and hand-turned bronze.
                                Functional sculptures engineered to outlive architectural eras.
                            </Typography>
                        </Box>

                        <Box className="flex flex-col sm:flex-row gap-4">
                            <Button
                                variant="contained"
                                endIcon={<ArrowForward />}
                                className="!bg-primary hover:!bg-secondary !text-primary-foreground !rounded-lg !px-8 !py-4 !font-sans !text-label-md !uppercase !tracking-wider"
                            >
                                Explore Edition N°04
                            </Button>

                            <Button
                                variant="contained"
                                startIcon={<MenuBookOutlined />}
                                className="!bg-muted hover:!bg-tertiary-light !text-foreground !rounded-lg !px-8 !py-4 !font-sans !text-label-md !uppercase !tracking-wider"
                            >
                                Read the Monograph
                            </Button>
                        </Box>

                        <Box className="grid grid-cols-1 sm:grid-cols-3 gap-5 bg-muted p-6 rounded-xl">
                            {[
                                ["Origin", "Carrara & Kyoto", "Single-quarry provenance"],
                                ["Material Metric", "100% Tactile", "Zero synthetic binders"],
                                ["Archival Ledger", "Certificate N° 489", "Individually stamped"],
                            ].map(([label, value, detail]) => (
                                <Box key={label}>
                                    <Typography className="!text-label-sm !uppercase !tracking-wider !text-muted-foreground">
                                        {label}
                                    </Typography>
                                    <Typography className="!font-display !text-xl !text-primary !mt-2">
                                        {value}
                                    </Typography>
                                    <Typography className="!text-body-sm !text-muted-foreground !mt-1">
                                        {detail}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    <Box className="lg:col-span-5 relative">
                        <Box className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted shadow-xl group">
                            <CardMedia
                                component="img"
                                image="https://lh3.googleusercontent.com/aida-public/AB6AXuDylkkVe_ZIA0lGTgOwLEJJcQr1TRkzUdy6MxY6EHUQM83dEU_lm9T9kTrvsw1JCT-eNa_QSkvulc3M5J6XF4KvKla7VQq2v_MVWT1HW3PVcOAEZtb7abv9u7A_HhGdBsEfN0q2nUWVG86sxxrZakazNR07WVBGaJQunUw2XBTRecf9TmILCehfdGcsNy8k18VBOzSBa9DUO5H9aKNwNRTG0tR7NjA5DaxH-GeSWf8"
                                alt="Sculptural travertine vessel"
                                className="!w-full !h-full !object-cover !transition-transform !duration-700 group-hover:!scale-105"
                            />

                            <Box className="absolute top-5 left-5 bg-background/90 backdrop-blur-md px-4 py-2 rounded-full">
                                <Typography className="!text-label-sm !uppercase !tracking-wider !text-primary">
                                    Sculptural Object 01 • Travertine & Smoked Clay
                                </Typography>
                            </Box>

                            <Box className="absolute bottom-5 left-5 right-5 bg-background/95 backdrop-blur-md p-5 rounded-lg flex justify-between items-center">
                                <Box>
                                    <Typography className="!text-label-sm !uppercase !text-muted-foreground">
                                        Archival Piece
                                    </Typography>
                                    <Typography className="!font-display !text-xl !text-primary">
                                        Monumental Vessel N°04
                                    </Typography>
                                </Box>

                                <Box className="text-right">
                                    <Typography className="!text-label-sm !text-secondary !font-semibold">
                                        € 2,450 EUR
                                    </Typography>
                                    <Typography className="!text-body-sm !text-muted-foreground">
                                        Ed. of 30
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// Press section
function PressSection() {
    return (
        <Box className="bg-muted py-8">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <Box className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                        Critical Acclaim & Institutional Reviews
                    </Typography>

                    <Box className="flex flex-wrap justify-center gap-8 md:gap-12">
                        {["VOGUE SCANDINAVIA", "WALLPAPER*", "HYPEBEAST", "Architectural Digest"].map(
                            (name) => (
                                <Typography
                                    key={name}
                                    className="!font-display !text-lg !font-semibold !text-foreground"
                                >
                                    {name}
                                </Typography>
                            )
                        )}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// Reusable product card
function ProductCard({ product ,onClick}) {
    return (
        <Card  className="!bg-muted !rounded-xl !shadow-none hover:!shadow-lg !transition-shadow !overflow-hidden !flex !flex-col">
            <Box className="relative aspect-[3/4] overflow-hidden bg-surface group">
                <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.name}
                    className="!h-full !w-full !object-cover !transition-transform !duration-700 group-hover:!scale-105"
                />

                <Chip
                    label={product.number}
                    className="!absolute !top-4 !left-4 !bg-background/90 !text-primary !font-sans !text-label-sm"
                />

                <Chip
                    label={product.status}
                    className="!absolute !top-4 !right-4 !bg-secondary !text-white !font-sans !text-label-sm"
                />
            </Box>

            <CardContent className="!p-6 !flex !flex-col !flex-1">
                <Box className="flex justify-between items-center gap-2">
                    <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                        {product.category}
                    </Typography>

                    <Typography className="!font-sans !font-semibold !text-primary">
                        {product.price}
                    </Typography>
                </Box>

                <Typography className="!font-display !text-2xl !text-primary !mt-3">
                    {product.name}
                </Typography>

                <Typography className="!text-body-sm !text-muted-foreground !mt-3 !leading-relaxed">
                    {product.description}
                </Typography>

                <Box className="mt-auto pt-5">
                    <Divider className="!border-border !mb-4" />

                    <Box className="flex justify-between items-center gap-2">
                        <Typography className="!text-label-sm !text-muted-foreground">
                            {product.specification}
                        </Typography>

                        <Button
                            endIcon={<ArrowForward />}
                            onClick={onClick}
                            className="!text-primary hover:!text-secondary !font-sans !text-label-sm !uppercase !font-semibold !shrink-0"
                        >
                            {product.action}
                        </Button>
                    </Box>
                </Box>
            </CardContent>
        </Card>
    );
}

// Curated drops
function CuratedDrops({navigate}) {
    return (
        <Box id="curated-drops" className="bg-background py-20">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <SectionHeading
                    label="Current Catalog • Spring Cycle"
                    title={
                        <>
                            Curated Drops{" "}
                            <span className="text-muted-foreground">• Edition N°04</span>
                        </>
                    }
                    description="Manufactured in limited numbered series with signed certificate of origin and closed-loop provenance."
                />

                <Box className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.name} product={product} onClick={()=>navigate(ROUTES.LOGIN)} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
}

// Manifesto
function Manifesto() {
    return (
        <Box className="bg-primary text-primary-foreground py-20 relative overflow-hidden">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <Box className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <Box className="lg:col-span-2">
                        <Architecture className="!text-secondary !text-3xl" />

                        <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground !mt-3">
                            Manifesto 2025
                        </Typography>
                    </Box>

                    <Box className="lg:col-span-8">
                        <Typography className="!font-display !text-3xl md:!text-5xl !leading-tight !text-background">
                            “We craft timeless objects at the intersection of{" "}
                            <span className="italic !text-secondary">architecture</span>, raw
                            materiality, and deliberate restraint.”
                        </Typography>

                        <Box className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                            <Typography className="!text-body-md !text-muted-foreground">
                                We reject seasonal obsolescence. Our workshop treats furniture,
                                garments, and lighting as enduring domestic monuments. Forms
                                are stripped until only the tactile weight of pure substance
                                remains.
                            </Typography>

                            <Typography className="!text-body-md !text-muted-foreground">
                                Every curve honors the tension between precision CAD geometry
                                and organic material surrender. Manufactured in ethical
                                workshops spanning Kyoto, Florence, and the Swiss Jura.
                            </Typography>
                        </Box>
                    </Box>

                    <Box className="lg:col-span-2 bg-muted/10 rounded-xl p-6">
                        <Typography className="!font-display !text-4xl !text-background">
                            100%
                        </Typography>

                        <Typography className="!text-label-sm !uppercase !tracking-wider !text-muted-foreground !mt-2">
                            Single Estate Traceability
                        </Typography>

                        <Button className="!text-secondary !mt-4 !text-label-sm !uppercase">
                            Audited Ledger →
                        </Button>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// Reusable material card
function MaterialCard({ material }) {
    return (
        <Card className="!bg-muted !rounded-xl !shadow-none hover:!shadow-md !transition-shadow !overflow-hidden !flex !flex-col">
            <Box className="relative aspect-square overflow-hidden group">
                <CardMedia
                    component="img"
                    image={material.image}
                    alt={material.name}
                    className="!w-full !h-full !object-cover !transition-transform !duration-700 group-hover:!scale-105"
                />

                <Chip
                    label={material.location}
                    className="!absolute !bottom-3 !left-3 !bg-background/90 !text-primary !text-label-sm"
                />
            </Box>

            <CardContent className="!p-5 !flex !flex-col !flex-1">
                <Typography className="!text-label-sm !uppercase !tracking-widest !text-secondary !font-semibold">
                    {material.category}
                </Typography>

                <Typography className="!font-display !text-2xl !text-primary !mt-2">
                    {material.name}
                </Typography>

                <Typography className="!text-body-sm !text-muted-foreground !mt-3 !leading-relaxed">
                    {material.description}
                </Typography>

                <Box className="flex justify-between gap-2 mt-auto pt-5">
                    {material.specs.map((spec) => (
                        <Typography
                            key={spec}
                            className="!text-label-sm !text-muted-foreground"
                        >
                            {spec}
                        </Typography>
                    ))}
                </Box>
            </CardContent>
        </Card>
    );
}

// Material spotlight
function MaterialSpotlight() {
    return (
        <Box className="bg-background py-20">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <SectionHeading
                    label="Substance & Provenance"
                    title="Materiality Spotlight"
                    description="Unvarnished, unsoftened, and untreated. Our raw materials age in dialogue with human touch and sunlight, accumulating an authentic biographical patina."
                />

                <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {materials.map((material) => (
                        <MaterialCard key={material.name} material={material} />
                    ))}
                </Box>
            </Container>
        </Box>
    );
}

// Private viewing
function PrivateViewing() {
    return (
        <Box className="bg-muted py-20">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <Box className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <Box className="lg:col-span-7 relative">
                        <Box className="aspect-[16/10] overflow-hidden rounded-xl">
                            <CardMedia
                                component="img"
                                image="https://lh3.googleusercontent.com/aida-public/AB6AXuC3dGvsKnVhlG7IQABNW5Us3bjKvvNyylgMJszNji_TPqjTZ5y7EZBpAHazTWmQido6VJROpqGUFItjD_e33bCx25JkxaxlG7K9n84JZq70VghyVEW5pPAKCzUEjCKsXrRyRzYdQ9LcGS_uKpkoP1_5Y1Q81dwbErOA-n_r3g0W7Nb9ZuMEWDISvpyQ53HoZRA9bCxss11Kj6gXOtiF9uV-RbSoe3XW6scgYIYCXXo"
                                alt="Architectural interior"
                                className="!w-full !h-full !object-cover"
                            />
                        </Box>

                        <Box className="absolute -bottom-6 right-6 max-w-xs bg-background p-5 rounded-lg shadow-md hidden sm:block">
                            <Typography className="!text-label-sm !uppercase !text-secondary">
                                Exhibition View
                            </Typography>

                            <Typography className="!text-body-sm !text-primary !mt-2">
                                Pavilion Le Corbusier Installation • Edition N°04 Private
                                Preview
                            </Typography>
                        </Box>
                    </Box>

                    <Box className="lg:col-span-5">
                        <Typography className="!text-label-sm !uppercase !tracking-widest !text-muted-foreground">
                            Private Client Services
                        </Typography>

                        <Typography className="!font-display !text-4xl !text-primary !mt-4">
                            Reserve a Private Viewing Salon.
                        </Typography>

                        <Typography className="!text-body-md !text-muted-foreground !mt-5 !leading-relaxed">
                            Experience the tactile resonance of Edition N°04 in person.
                            Private one-on-one appointments are hosted weekly at our Paris,
                            Kyoto, and Zurich showrooms with our curatorial directors.
                        </Typography>

                        <Box className="mt-8 space-y-5">
                            <Box>
                                <Typography className="!text-label-sm !uppercase !tracking-wider !text-muted-foreground !mb-2">
                                    Select Atelier Destination
                                </Typography>

                                <Select
                                    fullWidth
                                    defaultValue="paris"
                                    size="medium"
                                    className="!bg-background !rounded-lg"
                                    sx={{
                                        "& .MuiInputBase-input": {
                                            color: "var(--color-foreground)",
                                        },
                                        "& .MuiInputBase-input::placeholder": {
                                            color: "var(--color-muted-foreground)",
                                            opacity: 1,
                                        },
                                    }}
                                >
                                    <MenuItem value="paris">
                                        Paris Atelier • 14 Rue de Turenne
                                    </MenuItem>
                                    <MenuItem value="kyoto">
                                        Kyoto Atelier • Gion Minami-gawa
                                    </MenuItem>
                                    <MenuItem value="zurich">
                                        Zurich Atelier • Neumarkt 22
                                    </MenuItem>
                                    <MenuItem value="newyork">
                                        New York Salon • Mercer Street
                                    </MenuItem>
                                </Select>
                            </Box>

                            <Box className="flex flex-col sm:flex-row gap-3">
                                <TextField
                                    fullWidth
                                    type="email"
                                    placeholder="Your correspondence email"
                                    size="medium"
                                    className="!bg-background !rounded-lg"
                                    sx={{
                                        "& .MuiInputBase-input": {
                                            color: "var(--color-foreground)",
                                        },
                                        "& .MuiInputBase-input::placeholder": {
                                            color: "var(--color-muted-foreground)",
                                            opacity: 1,
                                        },
                                    }}
                                />

                                <Button
                                    variant="contained"
                                    className="!bg-primary hover:!bg-secondary !text-primary-foreground !rounded-lg !px-6 !whitespace-nowrap"
                                >
                                    Request Slot
                                </Button>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// Footer
function Footer() {
    const columns = [
        {
            title: "Curation",
            links: [
                "Haute Joaillerie",
                "Architectural Objects",
                "Editions N°01–N°04",
                "Monographs",
            ],
        },
        {
            title: "Concierge",
            links: [
                "Courier & Delivery",
                "White-Glove Assembly",
                "Certificate of Origin",
                "Private Viewing",
            ],
        },
    ];

    return (
        <Box className="bg-muted mt-10 py-16">
            <Container maxWidth={false} className="!max-w-[1680px]">
                <Box className="grid grid-cols-1 md:grid-cols-12 gap-10">
                    <Box className="md:col-span-5">
                        <Typography className="!font-display !text-3xl !text-primary">
                            ATELIER
                        </Typography>

                        <Typography className="!text-body-sm !text-muted-foreground !mt-4 !max-w-md">
                            A digital salon dedicated to tactile luxury, collectible design,
                            and archival editions. Published bi-annually with global atelier
                            distribution.
                        </Typography>

                        <Typography className="!text-label-sm !uppercase !tracking-widest !text-primary !mt-8 !mb-3">
                            Dispatch Journal
                        </Typography>

                        <Box className="flex flex-col sm:flex-row gap-2 max-w-md !text-foreground">
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Enter your correspondence email"
                                type="email"
                                className="!bg-background"
                                sx={{
                                    "& .MuiInputBase-input": {
                                        color: "var(--color-foreground)",
                                    },
                                    "& .MuiInputBase-input::placeholder": {
                                        color: "var(--color-muted-foreground)",
                                        opacity: 1,
                                    },
                                }}
                            />

                            <Button
                                variant="contained"
                                className="!bg-primary hover:!bg-secondary !text-primary-foreground !rounded-lg"
                            >
                                Subscribe
                            </Button>
                        </Box>
                    </Box>

                    {columns.map((column) => (
                        <Box key={column.title} className="md:col-span-2">
                            <Typography className="!text-label-sm !uppercase !tracking-widest !text-primary !font-semibold !mb-5">
                                {column.title}
                            </Typography>

                            <Box className="flex flex-col gap-3">
                                {column.links.map((link) => (
                                    <Typography
                                        key={link}
                                        className="!text-body-sm !text-muted-foreground hover:!text-secondary !cursor-pointer"
                                    >
                                        {link}
                                    </Typography>
                                ))}
                            </Box>
                        </Box>
                    ))}

                    <Box className="md:col-span-3">
                        <Typography className="!text-label-sm !uppercase !tracking-widest !text-primary !font-semibold !mb-5">
                            Commitment
                        </Typography>

                        <Typography className="!text-body-sm !text-muted-foreground">
                            Our environmental ledger tracks closed-loop material cycles,
                            carbon-neutral artisan freight, and single-estate mineral
                            provenance.
                        </Typography>

                        <Button className="!text-primary !underline !underline-offset-4 !mt-4 !px-0 hover:!text-secondary">
                            Review 2024 Ledger →
                        </Button>
                    </Box>
                </Box>

                <Divider className="!border-border !my-12" />

                <Box className="flex flex-col md:flex-row justify-between items-center gap-5">
                    <Typography className="!text-label-sm !uppercase !tracking-wider !text-muted-foreground">
                        © 2025 ATELIER EDITIONS LLC. ALL RIGHTS RESERVED.
                    </Typography>

                    <Box className="flex gap-6">
                        {["PARIS", "KYOTO", "ZÜRICH", "NEW YORK"].map((city) => (
                            <Typography
                                key={city}
                                className="!text-label-sm !uppercase !tracking-wider !text-muted-foreground"
                            >
                                {city}
                            </Typography>
                        ))}
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}

// Main Home Page
export default function Home() {
    const navigate = useNavigate()
    return (
        <Box className="min-h-screen bg-background font-sans text-foreground">
            <Header />

            <Box component="main">
                <HeroSection />
                <PressSection />
                <CuratedDrops navigate={navigate}/>
                <Manifesto />
                <MaterialSpotlight />
                <PrivateViewing />
            </Box>

            <Footer />
        </Box>
    );
}
