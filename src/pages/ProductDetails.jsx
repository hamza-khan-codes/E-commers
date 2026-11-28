
import { useState } from "react";

import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Alert,
    Avatar,
    Box,
    Button,
    Chip,
    Dialog,
    DialogContent,
    Divider,
    IconButton,
    Snackbar,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";

import {
    Search,
    ShoppingBagOutlined,
    ExpandMore,
    ZoomIn,
    Lock,
    Verified,
    Straighten,
    Close,
    CheckCircle,
   SpaOutlined ,
    Architecture,
    LocalShipping,
    DryCleaning,
    ArrowForward,
    CameraAlt,
} from "@mui/icons-material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

// --------------------------------------------------
// DATA
// --------------------------------------------------

const galleryImages = [
    {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA5_gZH2hbZY3Q_A_NqKLjLNcPQIw8DgOApi0RYu7YJp5ygMXo8_jUxopEpQEh-7UKtoDU0jbRNLROVLN8lHhQwm918OD5YVh-CJ_A9wLvjducQME2_Ll2RMD-oQ7Vo_wM5mhkIUdTDgQSStYMdmrrS4MlRFpr6IIKDQePGQ-tJckgmTCNCATY_FoQZd090ALiF6QMO6qnM_HAvmhXe2_jjopeJ_1aJeKhdn-Gvu6U",
        alt: "Front view of the chalk stone wool trench coat",
        label: "Front View",
    },
    {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzL8RY9u4FB_wCn5pGGM9nEhuHRKuvZ61Dqj0N1N469EXHdK4TpddtlnRMcRmUhK9MFCZc-cw196VaifJ34usjBinq-pIcNOLrFSg6A-tylVymhfFKz2hHxn955WVdX_2TmUQ7q82dgbpS3iINekSqwuQjsYFFsKgBjEO_xfiEKUgyEXgeBNpAu3la4FoSHKGMJJyjBL3T87OvZKEGNlNGhG3uU6FAjx5sqpG_STg",
        alt: "Close-up of the wool fabric weave",
        label: "Macro 480GSM Weave",
    },
    {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6-hX7lN9xzbXYmt5hyd6W5f67lOMcmR6Rc8jcFTdRMYOhvNL6ie9ZKxoyxBoYbuD5Q8LULw4H_MAYjQVMg_Zo72jCsF4osptxKTsSxmTbECWFlR3UVWI7GXD0ZREsJWigdo1aK4noYnondZa0O2wtwIV798vs-lJUcDibfiH_ij-GECPm8zmb7toU23Z_th4ZRcTD5Pq134h2sRI3XK860qAsTUV-vlvBryHm0g",
        alt: "Back view showing the trench coat drape",
        label: "Drape & Storm Shield",
    },
    {
        src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCfteuna0-9j9JBQ7_1P2dB_uFW5sVG8WgAIAeZhsZsDfBr1DIRe-Si9nVEko8J32rce18N03lHedceOU08RrjBJk1cZQIy-HkNxeAepyPSueKLhCYrK6nUH1yNTeNeY-n4Zuo9oxN_gf1vsi4dNKaaFKOlsMKZt2C8S9G_HUj-6NMeTObvnCMz1LbHTDkY5AKuTilwr4ER0OJ-dMDazdmd1BsPuCvZsHTT0KoC5Ck",
        alt: "Editorial runway photograph of the trench coat",
        label: "Silhouette Study",
    },
];

const colorways = [
    { name: "Chalk Stone", color: "#E5E0D5" },
    { name: "Smoked Basalt", color: "#272624" },
    { name: "Raw Ochre", color: "#9B633F" },
];

const sizes = [
    { eu: "44", fit: "XS" },
    { eu: "46", fit: "S" },
    { eu: "48", fit: "M" },
    { eu: "50", fit: "L" },
    { eu: "52", fit: "XL" },
];

const relatedProducts = [
    {
        name: "Forma Sculpted Loafers",
        ref: "Ref. 419-FM • Tuscany Calf",
        category: "Footwear Object",
        price: "$490",
        description:
            "Carved blake-stitched footwear with chisel-edge welt and stacked leather cuban heel.",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuA_j7ub6TmM7AItll_4jKFnvaH61gBBt9d0Pr3kVmISz8uo4gHEGicKZv7WFRGBMqJ5jxCCtYQGZV-y7mUCPHplA2CftfDv7XLLnEdkULwY-ujiE28I-VkTRyNL4N-DMFVzz2PWwoB5yr84m3ojsn9Ls_Xg_ruTK9RP0bTcnN8o2twLByjx8YCB-pT58dj1XI_SF3132a5MwzxDC1UjigZDDx3n6sSOaN_oLXqJHdc",
    },
    {
        name: "Monolithic Incense Vessel",
        ref: "Ref. 702-OB • Cast Bronze",
        category: "Atelier Living",
        price: "$185",
        description:
            "Sand-cast in Kyoto with raw brushed surface, includes 30 sticks of virgin Hinoki cypress.",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDBiAZl3NId_KfrT0tyDxYDX_7ozSq5hK5duPWy9GPLy-y9AyZOg8gbkVL1EtMcmSSjdYaK4Bq4W3ZE6WENdFlwtYtYgy3Wfz7Zoz9MNUAP7rnTXszeltrgxFsajg9gkOywN9bmepmIypEohqoKDodu6q6lqzN9wOWAoK9OEEZ7lh2eylHilOccvV-lZBA2hQ_D2lkXwPoU6OjYnWn9XuXyCj4kM-_ML2mDsq3N-TY",
    },
    {
        name: "Gauze Frayed Silk Scarf",
        ref: "Ref. 308-TX • Habotai Silk",
        category: "Archival Textile",
        price: "$210",
        description:
            "Hand-loomed featherweight raw silk with natural hand-pulled fringed selvedge borders.",
        image:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuDbjcupKNgh9Ik4G51ZfaHvX60UESVpR4r4HOX0DudHSG66_c3BCkdkZZ2UOfZCQ_HtKmMdCJ2ytIXkXjUyK_PhoGrMeGTcMfEnxTr3LDLQJNs2VdIHZXBF85V-5caMlFVWxzwMlJ-BAwOLoDIpZcYvQ6QmcaxcR076Kg4EsH3s2ca2Fr_yhWZx8MVfq_QRX6tnyhEYFrpdjpm4jkBl3pmLr4A0bq2fweYgS5Fj7vc",
    },
];

const measurementRows = [
    ["44 (XS)", "118", "52.5", "116", "62"],
    ["46 (S)", "122", "54", "118", "63"],
    ["48 (M)", "126", "55.5", "120", "64"],
    ["50 (L)", "130", "57", "122", "65"],
    ["52 (XL)", "134", "58.5", "124", "66"],
];

const productAccordions = [
    {
        title: "Material & Provenance",
        icon: <SpaOutlined />,
        content: (
            <>
                <Typography className="text-body-sm text-foreground">
                    100% Virgin Merino Wool (480 g/m²) sourced exclusively from
                    ethical regenerative pasturelands and spun at Lanificio F.lli
                    Cerruti in Biella, Italy.
                </Typography>

                <Box className="grid grid-cols-2 gap-3 rounded-lg bg-muted p-4">
                    <Box>
                        <Typography className="text-label-sm uppercase text-muted-foreground">
                            Milling Origin
                        </Typography>
                        <Typography className="text-body-sm font-semibold text-foreground">
                            Biella, Piedmont (IT)
                        </Typography>
                    </Box>

                    <Box>
                        <Typography className="text-label-sm uppercase text-muted-foreground">
                            Finishing
                        </Typography>
                        <Typography className="text-body-sm font-semibold text-foreground">
                            Water-Repellent Hydro-Finish
                        </Typography>
                    </Box>
                </Box>

                <Typography className="text-body-sm text-muted-foreground">
                    Lining: 100% Cupro Bemberg sourced from Osaka, Japan. Horn
                    buttons cast from ethically collected organic horn with
                    hand-engraved Atelier serials.
                </Typography>
            </>
        ),
    },
    {
        title: "Architectural Silhouette Notes",
        icon: <Architecture />,
        content: (
            <>
                <Typography className="text-body-sm text-foreground">
                    Constructed around a 15-degree off-axis asymmetric lapel
                    closure. The collar can be worn draped flat across the sternum
                    or fastened high into a funnel chimney to shield wind.
                </Typography>

                <Box className="flex flex-col gap-2 pl-5 text-body-sm text-muted-foreground">
                    <Typography component="li">
                        Integrated hidden waist tie belt with brass D-ring internal
                        anchor.
                    </Typography>
                    <Typography component="li">
                        Articulated curved two-piece sleeves crafted for ergonomic
                        drape.
                    </Typography>
                    <Typography component="li">
                        Deep 54cm inverted walking box pleat allowing natural
                        sculptural stride.
                    </Typography>
                </Box>
            </>
        ),
    },
    {
        title: "Climate-Neutral Delivery & Returns",
        icon: <LocalShipping />,
        content: (
            <>
                <Typography className="text-body-sm text-foreground">
                    Delivered via specialized climate-neutral express courier.
                    Arrives encased in an unbleached organic linen garment carrier
                    with a heavy brass hanger and personalized archivist
                    provenance letter.
                </Typography>
                <Typography className="text-body-sm text-muted-foreground">
                    Complimentary 21-day courier pick-up returns available across
                    the EU, US, Japan, and Switzerland.
                </Typography>
            </>
        ),
    },
    {
        title: "Care & Longevity",
        icon: <DryCleaning />,
        content: (
            <>
                <Typography className="text-body-sm text-foreground">
                    Professional eco-friendly dry clean only. Brush periodically
                    with a horsehair clothes brush to maintain nap luster. Store on
                    a wide contoured wooden hanger away from direct moisture.
                </Typography>
                <Typography className="text-body-sm text-muted-foreground">
                    Includes lifetime Atelier Repair Guarantee: complimentary
                    seam renewal and spare horn buttons available on request.
                </Typography>
            </>
        ),
    },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

function SectionLabel({ children, className = "" }) {
    return (
        <Typography
            className={`font-label-sm text-label-sm uppercase tracking-widest text-muted-foreground ${className}`}
        >
            {children}
        </Typography>
    );
}

function ProductImage({ src, alt, className = "" }) {
    return (
        <Box
            component="img"
            src={src}
            alt={alt}
            className={`h-full w-full object-cover ${className}`}
        />
    );
}

function RelatedProductCard({ product, onQuickView }) {
    return (
        <Box className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            <Box className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <ProductImage
                    src={product.image}
                    alt={product.name}
                    className="transition-transform duration-700 group-hover:scale-105"
                />

                <Chip
                    label={product.category}
                    size="small"
                    className="absolute left-3 top-3 !bg-background/90 !text-foreground !font-label-sm !text-label-sm"
                />
            </Box>

            <Box className="flex flex-col gap-2">
                <SectionLabel>{product.ref}</SectionLabel>

                <Box className="flex items-baseline justify-between gap-2">
                    <Typography className="font-display text-xl text-foreground transition-colors group-hover:text-secondary">
                        {product.name}
                    </Typography>

                    <Typography className="shrink-0 text-body-md font-semibold text-foreground">
                        {product.price}
                    </Typography>
                </Box>

                <Typography className="text-body-sm text-muted-foreground">
                    {product.description}
                </Typography>

                <Button
                    onClick={() => onQuickView(product)}
                    fullWidth
                    className="!mt-2 !rounded-lg !bg-muted !py-2 !font-label-sm !text-label-sm !uppercase !tracking-wider !text-foreground hover:!bg-primary hover:!text-primary-foreground"
                >
                    Quick View Spec
                </Button>
            </Box>
        </Box>
    );
}

// --------------------------------------------------
// MAIN PAGE
// --------------------------------------------------

export default function ProductDetails() {
    const [activeImage, setActiveImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState("Chalk Stone");
    const [selectedSize, setSelectedSize] = useState(sizes[2].eu);
    const [bagCount, setBagCount] = useState(3);

    const [fitGuideOpen, setFitGuideOpen] = useState(false);
    const [toastOpen, setToastOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState(
        "N°12 Oblique Trench • Chalk Stone"
    );

    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [email, setEmail] = useState("");
    const [subscribed, setSubscribed] = useState(false);

    const activeColor = colorways.find(
        (color) => color.name === selectedColor
    );

    const addToBag = () => {
        setBagCount((count) => count + 1);
        setToastMessage(
            `N°12 Oblique Trench • ${selectedColor} • EU ${selectedSize}`
        );
        setToastOpen(true);
    };

    const handleQuickView = (product) => {
        setQuickViewProduct(product);
    };

    const handleSubscribe = (event) => {
        event.preventDefault();

        if (!email.trim()) return;

        setSubscribed(true);
        setEmail("");
    };

    return (
        <Box className="min-h-screen overflow-hidden bg-background font-sans text-foreground">
            {/* HEADER */}

            <Box className="fixed left-0 right-0 top-0 z-40 border-b border-border/60 bg-background/90 shadow-sm backdrop-blur-xl">
                <Box className="bg-muted py-2 text-center">
                    <Typography className="text-label-sm uppercase tracking-widest text-muted-foreground">
                        Complimentary express courier delivery worldwide • New
                        drop: Edition N°04
                    </Typography>
                </Box>

                <Box className="mx-auto flex h-20 max-w-[1680px] items-center justify-between gap-4 px-4 md:px-10">
                    <Box className="flex items-center gap-8">
                        <Box className="flex items-center gap-3">
                            <Typography className="font-display text-2xl font-semibold tracking-widest text-foreground">
                                ATELIER
                            </Typography>
                        </Box>

                        <Box className="hidden items-center gap-8 lg:flex">
                            <Button className="!rounded-none !border-b !border-primary !px-0 !py-2 !font-label-md !text-label-md !uppercase !tracking-wider !text-foreground">
                                Collection
                            </Button>

                            <Button className="!px-0 !font-label-md !text-label-md !uppercase !tracking-wider !text-muted-foreground hover:!text-foreground">
                                Exhibits
                            </Button>

                            <Button className="!px-0 !font-label-md !text-label-md !uppercase !tracking-wider !text-muted-foreground hover:!text-foreground">
                                Archive
                            </Button>
                        </Box>
                    </Box>

                    <Box className="flex items-center gap-2 md:gap-4">
                        <Button
                            startIcon={<Search />}
                            className="!min-w-0 !px-2 !font-label-md !text-label-md !uppercase !text-muted-foreground hover:!text-foreground"
                        >
                            <Box component="span" className="hidden sm:inline">
                                Search
                            </Box>
                        </Button>

                        <Button
                            startIcon={<ShoppingBagOutlined />}
                            className="!min-w-0 !gap-1 !rounded-full !bg-muted !px-3 !py-2 !text-foreground hover:!bg-accent"
                        >
                            <Typography className="text-label-sm font-semibold">
                                {bagCount}
                            </Typography>
                        </Button>

                        <Avatar
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn9uLxND_8nGsvMQ621-4xd307EIYr0LDUpVLjCFt4CbH8aOAIxYDiOeSreVFoZ-6_nfZfkP7xkG5yMIyuLPuVUDgOHwaN1suGb_Mhy6xMg1A12PiUTY8np7QwKg4Q5Dvfy7IAkBR5TIE8tgyaw6aqfyb39OEjKwtbkEcYOw1dhcmzvBBBo416H-I5WnVRPgiFFbLCgHKIdtfksOdaO1YM83HzkmE_A6DNNuGrZLE"
                            className="!h-9 !w-9 border border-border"
                        />
                    </Box>
                </Box>
            </Box>

            {/* MAIN */}

            <Box component="main" className="w-full pt-28">
                {/* BREADCRUMB */}

                <Box className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-10">
                    <Box className="flex flex-wrap items-center gap-2">
                        <SectionLabel>Archival Archive</SectionLabel>
                        <Typography className="text-muted-foreground">/</Typography>
                        <SectionLabel>Outerwear Editions</SectionLabel>
                        <Typography className="text-muted-foreground">/</Typography>
                        <Typography className="text-label-sm font-semibold uppercase tracking-widest text-foreground">
                            Ref. 883-AT
                        </Typography>
                    </Box>

                    <Box className="flex items-center gap-3">
                        <Box className="h-2 w-2 rounded-full bg-secondary" />
                        <SectionLabel className="text-secondary">
                            Studio Prototype 04
                        </SectionLabel>
                        <Typography className="hidden text-muted-foreground sm:block">
                            •
                        </Typography>
                        <SectionLabel className="hidden sm:block">
                            Series Run: 120 Pieces
                        </SectionLabel>
                    </Box>
                </Box>

                {/* PRODUCT DETAIL */}

                <Box className="mx-auto grid max-w-[1680px] grid-cols-1 items-start gap-8 px-4 py-4 lg:grid-cols-12 lg:gap-12 md:px-10">
                    {/* LEFT: GALLERY */}

                    <Box className="flex flex-col gap-4 lg:col-span-7">
                        {/* MAIN IMAGE */}

                        <Box className="group relative aspect-[4/5] overflow-hidden bg-muted">
                            <ProductImage
                                src={galleryImages[activeImage].src}
                                alt={galleryImages[activeImage].alt}
                                className="object-top transition-transform duration-700 group-hover:scale-[1.02]"
                            />

                            <Chip
                                label="Edition N°04 — Archival Issue"
                                size="small"
                                className="absolute left-4 top-4 !bg-background/90 !text-foreground !font-label-sm !text-label-sm !uppercase !tracking-wider"
                            />

                            <IconButton
                                onClick={() => setQuickViewProduct({
                                    name: "N°12 Oblique Double-Breasted Wool Trench",
                                    image: galleryImages[activeImage].src,
                                    price: "$840",
                                    description: galleryImages[activeImage].label,
                                })}
                                className="!absolute !bottom-4 !right-4 !bg-background/90 !text-foreground backdrop-blur-md hover:!bg-primary hover:!text-primary-foreground"
                                aria-label="Zoom detail"
                            >
                                <ZoomIn />
                            </IconButton>
                        </Box>

                        {/* SECONDARY IMAGES */}

                        <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {galleryImages.slice(1, 3).map((image, index) => (
                                <Box
                                    key={image.src}
                                    onClick={() => setActiveImage(index + 1)}
                                    className="group relative aspect-[3/4] cursor-pointer overflow-hidden bg-muted"
                                >
                                    <ProductImage
                                        src={image.src}
                                        alt={image.alt}
                                        className="transition-transform duration-700 group-hover:scale-105"
                                    />

                                    <Chip
                                        label={image.label}
                                        size="small"
                                        className="absolute bottom-3 left-3 !bg-background/90 !text-foreground !font-label-sm !text-label-sm"
                                    />
                                </Box>
                            ))}
                        </Box>

                        {/* RUNWAY IMAGE */}

                        <Box
                            onClick={() => setActiveImage(3)}
                            className="group relative aspect-[16/10] cursor-pointer overflow-hidden bg-muted"
                        >
                            <ProductImage
                                src={galleryImages[3].src}
                                alt={galleryImages[3].alt}
                                className="transition-transform duration-700 group-hover:scale-[1.02]"
                            />

                            <Box className="absolute bottom-4 left-4 max-w-sm rounded-lg bg-background/90 p-4 backdrop-blur-md">
                                <SectionLabel className="font-semibold text-secondary">
                                    Silhouette Study
                                </SectionLabel>
                                <Typography className="mt-1 text-body-sm text-foreground">
                                    Model is 188cm / 6'2" wearing archival size EU 48
                                    with generous drop-shoulder posture.
                                </Typography>
                            </Box>
                        </Box>

                        {/* THUMBNAILS */}

                        <Box className="flex flex-wrap items-center gap-3 pt-2">
                            {galleryImages.map((image, index) => (
                                <Box
                                    key={image.src}
                                    onClick={() => setActiveImage(index)}
                                    className={`h-20 w-16 cursor-pointer overflow-hidden rounded border transition-all ${activeImage === index
                                            ? "border-primary opacity-100 ring-1 ring-primary"
                                            : "border-border opacity-50 hover:opacity-100"
                                        }`}
                                >
                                    <ProductImage src={image.src} alt={image.alt} />
                                </Box>
                            ))}

                            <Box className="ml-auto flex items-center gap-2">
                                <CameraAlt className="!text-lg text-muted-foreground" />
                                <SectionLabel>4 Plates • Biella Wool Archive</SectionLabel>
                            </Box>
                        </Box>
                    </Box>

                    {/* RIGHT: PRODUCT INFORMATION */}

                    <Box className="flex flex-col gap-7 lg:sticky lg:top-32 lg:col-span-5">
                        {/* TITLE & PRICE */}

                        <Box className="flex flex-col gap-3">
                            <Box className="flex flex-wrap items-center justify-between gap-2">
                                <SectionLabel>
                                    Edition N°04 / Object Ref. 883-AT
                                </SectionLabel>

                                <Chip
                                    label="Limited 120 Ex."
                                    size="small"
                                    className="!bg-secondary !text-secondary-foreground !font-label-sm !text-label-sm !uppercase !tracking-wider"
                                />
                            </Box>

                            <Typography
                                component="h1"
                                className="font-display text-3xl leading-tight tracking-tight text-foreground md:text-4xl"
                            >
                                N°12 Oblique Double-Breasted Wool Trench
                            </Typography>

                            <Box className="flex flex-wrap items-baseline justify-between gap-2">
                                <Typography className="font-display text-3xl font-semibold text-foreground">
                                    $840{" "}
                                    <Typography
                                        component="span"
                                        className="text-label-md font-semibold uppercase text-muted-foreground"
                                    >
                                        USD
                                    </Typography>
                                </Typography>

                                <Typography className="text-body-sm text-muted-foreground">
                                    Tax included • Duties covered
                                </Typography>
                            </Box>

                            <Box className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-muted p-4">
                                <Typography className="text-body-sm text-foreground">
                                    Or 4 payments of{" "}
                                    <Box
                                        component="span"
                                        className="font-semibold text-foreground"
                                    >
                                        $210
                                    </Box>{" "}
                                    with bespoke split ledger.
                                </Typography>

                                <Button className="!min-w-0 !p-0 !font-label-sm !text-label-sm !uppercase !tracking-widest !text-secondary">
                                    Learn More
                                </Button>
                            </Box>
                        </Box>

                        {/* COLOR SELECTION */}

                        <Box className="flex flex-col gap-3">
                            <Box className="flex items-center justify-between">
                                <SectionLabel>Selected Colorway</SectionLabel>
                                <Typography className="text-body-md font-medium text-foreground">
                                    {selectedColor}
                                </Typography>
                            </Box>

                            <Box className="flex flex-wrap items-center gap-2">
                                {colorways.map((color) => {
                                    const isSelected = selectedColor === color.name;

                                    return (
                                        <Button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color.name)}
                                            startIcon={
                                                <Box
                                                    component="span"
                                                    className="h-7 w-7 shrink-0 rounded-full border border-border shadow-inner"
                                                    sx={{ backgroundColor: color.color }}
                                                />
                                            }
                                            className={`!rounded-full !px-2 !py-1 !text-left !normal-case ${isSelected
                                                    ? "!bg-muted !text-foreground"
                                                    : "!bg-transparent !text-muted-foreground hover:!bg-muted"
                                                }`}
                                        >
                                            <Typography
                                                className={`text-label-sm ${isSelected ? "font-semibold" : ""
                                                    }`}
                                            >
                                                {color.name}
                                            </Typography>
                                        </Button>
                                    );
                                })}
                            </Box>
                        </Box>

                        {/* SIZE SELECTION */}

                        <Box className="flex flex-col gap-3">
                            <Box className="flex flex-wrap items-center justify-between gap-3">
                                <Box className="flex items-center gap-2">
                                    <SectionLabel>Continental Sizing</SectionLabel>
                                    <Typography className="text-secondary">•</Typography>
                                    <SectionLabel className="font-semibold text-secondary">
                                        Drop-Shoulder Fit
                                    </SectionLabel>
                                </Box>

                                <Button
                                    onClick={() => setFitGuideOpen(true)}
                                    startIcon={<Straighten />}
                                    className="!min-w-0 !p-0 !font-label-sm !text-label-sm !uppercase !tracking-wider !text-foreground hover:!text-secondary"
                                >
                                    Fit Guide
                                </Button>
                            </Box>

                            <Box className="grid grid-cols-5 gap-2">
                                {sizes.map((size) => {
                                    const isSelected = selectedSize === size.eu;

                                    return (
                                        <Button
                                            key={size.eu}
                                            onClick={() => setSelectedSize(size.eu)}
                                            className={`!flex !h-14 !min-w-0 !flex-col !items-center !justify-center !rounded-lg !normal-case !transition-all ${isSelected
                                                    ? "!bg-primary !text-primary-foreground"
                                                    : "!bg-muted !text-foreground hover:!bg-accent"
                                                }`}
                                        >
                                            <Typography className="text-body-md font-semibold">
                                                {size.eu}
                                            </Typography>
                                            <Typography
                                                className={`text-label-sm ${isSelected
                                                        ? "text-primary-foreground/70"
                                                        : "text-muted-foreground"
                                                    }`}
                                            >
                                                {size.fit}
                                            </Typography>
                                        </Button>
                                    );
                                })}
                            </Box>

                            <Typography className="text-body-sm text-muted-foreground">
                                True to modern relaxed sizing. Designed with an
                                intentional dramatic shoulder overhang.
                            </Typography>
                        </Box>

                        {/* PURCHASE ACTIONS */}

                        <Box className="flex flex-col gap-3">
                            <Button
                                onClick={addToBag}
                                startIcon={<Lock />}
                                fullWidth
                                className="!h-12 !rounded-lg !bg-primary !font-label-md !text-label-md !uppercase !tracking-widest !text-primary-foreground !shadow-md hover:!bg-secondary hover:!text-secondary-foreground"
                            >
                                Instant Checkout • $840
                            </Button>

                            <Button
                                onClick={addToBag}
                                fullWidth
                                startIcon={<ShoppingBagOutlined />}
                                endIcon={
                                    <Chip
                                        label="Ships Within 24h"
                                        size="small"
                                        className="!bg-secondary !text-secondary-foreground !font-label-sm !text-label-sm"
                                    />
                                }
                                className="!h-12 !justify-between !rounded-lg !bg-muted !px-4 !font-label-md !text-label-md !uppercase !tracking-wider !text-foreground hover:!bg-accent"
                            >
                                Add to Atelier Bag
                            </Button>

                            <Box className="flex flex-wrap items-center justify-between gap-2 px-1">
                                <Box className="flex items-center gap-2">
                                    <Verified className="!text-base text-secondary" />
                                    <SectionLabel>
                                        Numbered Atelier Certificate
                                    </SectionLabel>
                                </Box>
                                <SectionLabel>Edition Drop N°04</SectionLabel>
                            </Box>
                        </Box>

                        {/* PRODUCT ACCORDIONS */}

                        <Box className="flex flex-col gap-2 pt-2">
                            {productAccordions.map((item, index) => (
                                <Accordion
                                    key={item.title}
                                    defaultExpanded={index === 0}
                                    disableGutters
                                    elevation={0}
                                    className="!overflow-hidden !rounded-lg !border !border-border !bg-muted !before:hidden"
                                    sx={{
                                        "&.Mui-expanded": { margin: 0 },
                                        "& .MuiAccordionSummary-root": {
                                            minHeight: 64,
                                        },
                                        "& .MuiAccordionSummary-content": {
                                            margin: "16px 0",
                                        },
                                    }}
                                >
                                    <AccordionSummary expandIcon={<ExpandMore />}>
                                        <Box className="flex items-center gap-3">
                                            <Box className="text-foreground">{item.icon}</Box>
                                            <Typography className="font-display text-lg text-foreground">
                                                {item.title}
                                            </Typography>
                                        </Box>
                                    </AccordionSummary>

                                    <AccordionDetails className="!flex !flex-col !gap-4 !px-4 !pb-5">
                                        {item.content}
                                    </AccordionDetails>
                                </Accordion>
                            ))}
                        </Box>
                    </Box>
                </Box>

                {/* EDITORIAL SECTION */}

                <Box className="mt-20 bg-muted py-16 md:py-24">
                    <Box className="mx-auto grid max-w-[1680px] grid-cols-1 items-center gap-12 px-4 lg:grid-cols-12 md:px-10">
                        <Box className="flex flex-col gap-5 lg:col-span-5">
                            <SectionLabel className="font-semibold text-secondary">
                                Archival Study • Pattern Cutting
                            </SectionLabel>

                            <Typography
                                component="h2"
                                className="font-display text-3xl leading-tight text-foreground md:text-5xl"
                            >
                                "A coat conceived not simply to enclose the frame, but to
                                sculpt the negative atmosphere around it."
                            </Typography>

                            <Typography className="text-body-lg text-muted-foreground">
                                Crafted over fourteen months of studio draping in Paris.
                                By angling the double-breasted axis 15 degrees, weight
                                distributes symmetrically across the collarbone rather
                                than pulling at the nape.
                            </Typography>

                            <Box className="flex flex-wrap items-center gap-6 pt-3">
                                {[
                                    ["14 Mo.", "Studio Prototyping"],
                                    ["480g", "Italian Merino"],
                                    ["120", "Numbered Units"],
                                ].map(([value, label], index) => (
                                    <Box key={label} className="flex items-center gap-6">
                                        <Box>
                                            <Typography className="font-display text-2xl font-semibold text-foreground">
                                                {value}
                                            </Typography>
                                            <SectionLabel>{label}</SectionLabel>
                                        </Box>

                                        {index !== 2 && (
                                            <Divider
                                                orientation="vertical"
                                                flexItem
                                                className="!border-border"
                                            />
                                        )}
                                    </Box>
                                ))}
                            </Box>
                        </Box>

                        <Box className="relative lg:col-span-7">
                            <Box className="aspect-[16/11] overflow-hidden rounded-xl bg-card shadow-xl">
                                <ProductImage
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCUHwnN9fx3Vzdr9CWOjzH2NFI2q1LT205xncVFU0-n40ZrWGssN610-g0rPyAgL-1xq0BUoGBhcw2XUq-EsJBwBmAKKcLe-p1TY26MoKM2-MFNL7G0Mlpc5TiAN0e2_TjJxf19PD8nALH_VYJk_qYclZyjgglhdKbt57uBI_vo3kuroCNIfAjyZtWZ_xO2SdXEIRvYTghOJc2LacO1N5MkaGSfpeBUr-kvLvpdc4"
                                    alt="Artisan workshop and tailoring process"
                                />
                            </Box>

                            <Box className="absolute -bottom-6 -left-4 hidden max-w-xs rounded-lg border border-border bg-card p-4 shadow-xl sm:block">
                                <SectionLabel className="font-semibold text-foreground">
                                    Craft Ledger N°04
                                </SectionLabel>
                                <Typography className="mt-2 text-body-sm text-muted-foreground">
                                    Hand-basted interior canvassing creates subtle
                                    structural memory that adapts to the wearer's anatomy.
                                </Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>

                {/* RELATED PRODUCTS */}

                <Box className="mx-auto max-w-[1680px] px-4 py-20 md:px-10">
                    <Box className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                        <Box className="flex flex-col gap-2">
                            <SectionLabel>Harmonious Ensemble</SectionLabel>
                            <Typography
                                component="h2"
                                className="font-display text-3xl text-foreground"
                            >
                                Pairs Harmoniously With
                            </Typography>
                        </Box>

                        <Button
                            endIcon={<ArrowForward />}
                            className="!w-fit !min-w-0 !p-0 !font-label-md !text-label-md !uppercase !tracking-wider !text-foreground hover:!text-secondary"
                        >
                            Explore Full Edition N°04 Wardrobe
                        </Button>
                    </Box>

                    <Box className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {relatedProducts.map((product) => (
                            <RelatedProductCard
                                key={product.ref}
                                product={product}
                                onQuickView={handleQuickView}
                            />
                        ))}
                    </Box>
                </Box>
            </Box>

            {/* FOOTER */}

            <Box component="footer" className="mt-12 bg-muted">
                <Box className="mx-auto max-w-[1680px] px-4 py-16 md:px-10">
                    <Box className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
                        <Box className="flex flex-col gap-5 md:col-span-5">
                            <Typography className="font-display text-3xl font-semibold tracking-wider text-foreground">
                                ATELIER
                            </Typography>

                            <Typography className="max-w-md text-body-sm text-muted-foreground">
                                A digital salon dedicated to tactile luxury, collectible
                                design, and archival editions. Published bi-annually with
                                global atelier distribution.
                            </Typography>

                            <Box className="pt-2">
                                <SectionLabel>Dispatch Journal</SectionLabel>

                                <Box
                                    component="form"
                                    onSubmit={handleSubscribe}
                                    className="mt-3 flex max-w-md flex-col gap-2 sm:flex-row"
                                >
                                    <TextField
                                        type="email"
                                        size="small"
                                        fullWidth
                                        required
                                        value={email}
                                        onChange={(event) => setEmail(event.target.value)}
                                        placeholder="Enter your correspondence email"
                                        className="!rounded-lg"
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                color: "var(--color-foreground)",
                                                backgroundColor: "var(--color-card)",
                                                "& fieldset": {
                                                    borderColor: "var(--color-border)",
                                                },
                                                "&:hover fieldset": {
                                                    borderColor: "var(--color-tertiary)",
                                                },
                                                "&.Mui-focused fieldset": {
                                                    borderColor: "var(--color-ring)",
                                                },
                                            },
                                            "& input::placeholder": {
                                                color: "var(--color-muted-foreground)",
                                                opacity: 1,
                                            },
                                        }}
                                    />

                                    <Button
                                        type="submit"
                                        className="!rounded-lg !bg-primary !px-5 !font-label-md !text-label-md !uppercase !tracking-wider !text-primary-foreground hover:!bg-secondary hover:!text-secondary-foreground"
                                    >
                                        Subscribe
                                    </Button>
                                </Box>

                                {subscribed && (
                                    <Typography className="mt-2 text-body-sm text-success">
                                        Thank you for subscribing to the Dispatch Journal.
                                    </Typography>
                                )}
                            </Box>
                        </Box>

                        {[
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
                        ].map((column) => (
                            <Box
                                key={column.title}
                                className="flex flex-col gap-4 md:col-span-2"
                            >
                                <SectionLabel className="font-semibold text-foreground">
                                    {column.title}
                                </SectionLabel>

                                {column.links.map((link) => (
                                    <Typography
                                        key={link}
                                        className="cursor-pointer text-body-sm text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link}
                                    </Typography>
                                ))}
                            </Box>
                        ))}

                        <Box className="flex flex-col gap-4 md:col-span-3">
                            <SectionLabel className="font-semibold text-foreground">
                                Commitment
                            </SectionLabel>

                            <Typography className="text-body-sm text-muted-foreground">
                                Our environmental ledger tracks closed-loop material
                                cycles, carbon-neutral artisan freight, and single-estate
                                mineral provenance.
                            </Typography>

                            <Button className="!w-fit !min-w-0 !p-0 !font-label-sm !text-label-sm !uppercase !tracking-wider !text-foreground !underline hover:!text-secondary">
                                Review 2024 Ledger →
                            </Button>
                        </Box>
                    </Box>

                    <Divider className="!my-10 !border-border" />

                    <Box className="flex flex-col items-center justify-between gap-5 md:flex-row">
                        <SectionLabel>
                            © 2025 ATELIER EDITIONS LLC. ALL RIGHTS RESERVED.
                        </SectionLabel>

                        <Box className="flex flex-wrap justify-center gap-6">
                            {["PARIS", "KYOTO", "ZÜRICH", "NEW YORK"].map((city) => (
                                <SectionLabel key={city}>{city}</SectionLabel>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Box>

            {/* FIT GUIDE DIALOG */}

            <Dialog
                open={fitGuideOpen}
                onClose={() => setFitGuideOpen(false)}
                fullWidth
                maxWidth="md"
                PaperProps={{
                    className: "!rounded-xl !border !border-border !bg-card !bg-none !text-foreground",
                }}
            >
                <DialogContent className="!p-5 md:!p-8 !bg-background !text-foreground">
                    <Box className="flex items-start justify-between gap-4 border-b border-border pb-5">
                        <Box className="flex flex-col gap-2">
                            <SectionLabel className="font-semibold text-secondary">
                                Atelier Measurement Matrix
                            </SectionLabel>

                            <Typography className="font-display text-xl text-foreground md:text-2xl">
                                Fit & Tailoring Protocol • Trench N°12
                            </Typography>
                        </Box>

                        <IconButton
                            onClick={() => setFitGuideOpen(false)}
                            className="!bg-muted !text-foreground hover:!bg-accent"
                        >
                            <Close />
                        </IconButton>
                    </Box>

                    <Typography className="my-5 text-body-sm text-muted-foreground">
                        All measurements are captured in centimeters with garment
                        laid flat. Designed for layered wear over tailored knitwear
                        or an unconstructed suit jacket.
                    </Typography>

                    <Box className="overflow-x-auto">
                        <Table size="small">
                            <TableHead>
                                <TableRow className="bg-muted">
                                    {[
                                        "Size (EU)",
                                        "Chest (cm)",
                                        "Shoulder (cm)",
                                        "Length (cm)",
                                        "Sleeve (cm)",
                                    ].map((heading) => (
                                        <TableCell
                                            key={heading}
                                            className="!whitespace-nowrap !font-label-sm !text-label-sm !uppercase !text-foreground"
                                        >
                                            {heading}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {measurementRows.map((row,i) => {
                                    const isReference = row[0].startsWith(selectedSize);
                                    console.log("row:",row[0],isReference)

                                    return (
                                        <TableRow
                                            key={row[0]}
                                            className={isReference ? "bg-accent" : ""}
                                        >
                                            {row.map((cell, index) => (
                                                <TableCell
                                                    key={index}
                                                    className={`!whitespace-nowrap !text-body-sm ${index === 0
                                                            ? isReference
                                                                ? "!font-bold !text-secondary"
                                                                : "!font-semibold !text-foreground"
                                                            : "!text-muted-foreground"
                                                        }`}
                                                >
                                                    {cell} {(isReference && index === 0) && " • Ref"}
                                                </TableCell>
                                            ))}
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </Box>

                    <Box className="mt-5 flex items-start gap-3 rounded-lg bg-muted p-4">
                        <InfoOutlinedIcon className="!mt-0.5 text-secondary" />

                        <Box>
                            <Typography className="text-body-sm font-semibold text-foreground">
                                Need Personal Archival Consultation?
                            </Typography>
                            <Typography className="text-body-sm text-muted-foreground">
                                Contact our digital concierge for custom sleeve
                                alterations or complimentary physical sizing sample
                                kits.
                            </Typography>
                        </Box>
                    </Box>

                    <Box className="mt-6 flex justify-end">
                        <Button
                            onClick={() => setFitGuideOpen(false)}
                            className="!rounded-lg !bg-primary !px-6 !font-label-md !text-label-md !uppercase !tracking-wider !text-primary-foreground"
                        >
                            Close Guide
                        </Button>
                    </Box>
                </DialogContent>
            </Dialog>

            {/* QUICK VIEW DIALOG */}

            <Dialog
                open={Boolean(quickViewProduct)}
                onClose={() => setQuickViewProduct(null)}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    className: "!rounded-xl !border !border-border !bg-card !bg-none !text-foreground",
                }}
            >
                {quickViewProduct && (
                    <DialogContent className="!p-5">
                        <Box className="mb-4 flex items-center justify-between">
                            <SectionLabel>Product Preview</SectionLabel>
                            <IconButton onClick={() => setQuickViewProduct(null)}>
                                <Close />
                            </IconButton>
                        </Box>

                        <Box className="mb-5 aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                            <ProductImage
                                src={quickViewProduct.image}
                                alt={quickViewProduct.name}
                            />
                        </Box>

                        <Typography className="font-display text-2xl text-foreground">
                            {quickViewProduct.name}
                        </Typography>

                        <Typography className="mt-2 text-body-md font-semibold text-secondary">
                            {quickViewProduct.price}
                        </Typography>

                        <Typography className="mt-3 text-body-sm text-muted-foreground">
                            {quickViewProduct.description}
                        </Typography>

                        <Button
                            onClick={() => setQuickViewProduct(null)}
                            fullWidth
                            className="!mt-5 !bg-primary !py-3 !font-label-md !text-label-md !uppercase !tracking-wider !text-primary-foreground"
                        >
                            Close Preview
                        </Button>
                    </DialogContent>
                )}
            </Dialog>

            {/* BAG NOTIFICATION */}

            <Snackbar
                open={toastOpen}
                autoHideDuration={4000}
                onClose={() => setToastOpen(false)}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    icon={<CheckCircle className="!text-secondary" />}
                    onClose={() => setToastOpen(false)}
                    severity="success"
                    className="!border !border-border !bg-card !text-foreground !shadow-xl"
                >
                    <Box className="flex flex-col gap-1">
                        <Typography className="text-label-sm font-semibold uppercase tracking-wider text-foreground">
                            Allocated to Your Bag
                        </Typography>
                        <Typography className="text-body-sm text-muted-foreground">
                            {toastMessage}
                        </Typography>
                    </Box>
                </Alert>
            </Snackbar>
        </Box>
    );
}
