
import { useState } from "react";

import {
    Box,
    Stack,
    Paper,
    Typography,
    Button,
    TextField,
    MenuItem,
    Checkbox,
    FormControlLabel,
    Divider,
    Avatar,
    InputAdornment,
} from "@mui/material";

import {
    Search,
    ShoppingBagOutlined,
    ExpandMore,
    ChevronRight,
    VerifiedUserOutlined,
    WorkspacePremiumOutlined,
    DryCleaningOutlined,
    BoltOutlined,
    FlightTakeoffOutlined,
    LockOutlined,
    CreditCardOutlined,
    ArrowForward,
    CachedOutlined,
    SpaOutlined,
    Inventory2Outlined,
    SupportAgentOutlined,
    CheckCircle,
} from "@mui/icons-material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { NOTFOUND, PRODUCTS } from "../data/products";
import { useParams } from "react-router";

const Field = ({
    label,
    defaultValue,
    placeholder,
    type = "text",
    ...props
}) => (
    <Stack spacing={0.75} className="w-full">
        <Typography className="font-label-sm text-label-sm uppercase tracking-wider text-muted-foreground">
            {label}
        </Typography>

        <TextField
            fullWidth
            size="medium"
            type={type}
            defaultValue={defaultValue}
            placeholder={placeholder}
            variant="outlined"
            {...props}
            sx={{
                "& .MuiOutlinedInput-root": {
                    height: 48,
                    backgroundColor: "#242424",
                    borderRadius: "5px",
                    color: "#FAF9F5",
                    fontFamily: "Plus Jakarta Sans",
                    fontSize: "0.875rem",
                    "& fieldset": {
                        borderColor: "#35332F",
                    },
                    "&:hover fieldset": {
                        borderColor: "#C85A32",
                    },
                    "&.Mui-focused fieldset": {
                        borderColor: "#C85A32",
                    },
                },
                "& input": {
                    padding: "12px 16px",
                },
                "& .MuiSelect-icon": {
                    color: "#A09C94",
                },
            }}
        />
    </Stack>
);

const SectionHeading = ({ number, title, right }) => (
    <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        flexWrap="wrap"
        gap={1}
    >
        <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                <Typography className="text-[11px] font-semibold">
                    {number}
                </Typography>
            </Box>

            <Typography className="font-display text-xl text-primary">
                {title}
            </Typography>
        </Stack>

        {right}
    </Stack>
);

const SmallLabel = ({ children, className = "" }) => (
    <Typography
        className={`font-label-sm text-label-sm uppercase tracking-widest ${className}`}
    >
        {children}
    </Typography>
);

export default function Checkout({ product }) {
    const { productId } = useParams()
    const PRODUCT = PRODUCTS.find((p) => (p.id == productId))
    const selectedProduct = PRODUCT || NOTFOUND

    

    const productPrice = Number(selectedProduct.price || 0);
    const productQuantity = Number(selectedProduct.quantity || 1);
    const currency = selectedProduct.currency || "USD";
    const subtotal = productPrice * productQuantity;
    const formatPrice = (amount) => new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
    }).format(amount);

    const [smsEnabled, setSmsEnabled] = useState(true);
    const [paymentStatus, setPaymentStatus] = useState("idle");
    const [checkoutData, setCheckoutData] = useState(null);

    const handleAcquisition = (event) => {
        event.preventDefault();

        if (paymentStatus === "loading") return;

        const formData = new FormData(event.currentTarget);
        const data = Object.fromEntries(formData.entries());

        const checkoutData = {
            orderId: crypto.randomUUID(),
            customer: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
            },
            shippingAddress: {
                country: data.country,
                street: data.streetAddress,
                city: data.city,
                state: data.state,
                postalCode: data.postalCode,
            },
            product: {
                id: selectedProduct.id || selectedProduct._id || "",
                name: selectedProduct.name || "",
                category: selectedProduct.category || "",
                image: selectedProduct.image || selectedProduct.imageUrl || "",
                color: selectedProduct.color || "",
                size: selectedProduct.size || "",
                quantity: productQuantity,
                price: productPrice,
            },
            payment: {
                method: "card",
                status: "pending",
            },
            smsUpdates: smsEnabled,
            total: subtotal,
            currency,
            createdAt: new Date().toISOString(),
        };

        setCheckoutData(checkoutData);
        console.log("Checkout Data:", checkoutData);

        setPaymentStatus("loading");
        setTimeout(() => setPaymentStatus("demo"), 1600);
    };

    const countries = [
        "United States (Complimentary Express)",
        "Switzerland (Zurich Atelier Direct)",
        "France (Paris Salon Dispatch)",
        "Japan (Kyoto Vault Forwarding)",
        "United Kingdom (London White-Glove)",
    ];

    return (
        <Box className="min-h-screen bg-background text-foreground font-sans">

            {/* HEADER */}

            <Box
                component="header"
                className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl shadow-sm"
            >
                <Box className="bg-muted py-2 text-center px-4">
                    <Typography className="font-label-sm text-label-sm uppercase tracking-widest text-muted-foreground">
                        Complimentary express courier delivery worldwide • New drop:
                        Edition N°04
                    </Typography>
                </Box>

                <Box className="max-w-[1680px] mx-auto px-6 lg:px-16 h-20 flex items-center justify-between gap-6">
                    <Stack direction="row" alignItems="center" spacing={5}>
                        <Stack
                            direction="row"
                            alignItems="center"
                            spacing={1}
                            className="cursor-pointer"
                        >
                            <Typography className="font-display text-xl font-semibold tracking-widest text-primary">
                                ATELIER
                            </Typography>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={4}
                            className="hidden lg:flex"
                        >
                            {["Collection", "Exhibits", "Archive"].map((item) => (
                                <Typography
                                    key={item}
                                    className="font-label-md text-label-md uppercase tracking-wider text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Stack>
                    </Stack>

                    <Stack direction="row" alignItems="center" spacing={2}>
                        <Button
                            startIcon={<Search />}
                            className="!text-muted-foreground !font-label-md !text-xs !uppercase"
                        >
                            <span className="hidden sm:inline">Search</span>
                        </Button>

                        <Button
                            startIcon={<ShoppingBagOutlined />}
                            endIcon={
                                <Typography className="text-xs font-semibold">3</Typography>
                            }
                            className="!bg-muted !text-primary !rounded-full !min-w-0 !px-3"
                        />

                        <Avatar
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAn9uLxND_8nGsvMQ621-4xd307EIYr0LDUpVLjCFt4CbH8aOAIxYDiOeSreVFoZ-6_nfZfkP7xkG5yMIyuLPuVUDgOHwaN1suGb_Mhy6xMg1A12PiUTY8np7QwKg4Q5Dvfy7IAkBR5TIE8tgyaw6aqfyb39OEjKwtbkEcYOw1dhcmzvBBBo416H-I5WnVRPgiFFbLCgHKIdtfksOdaO1YM83HzkmE_A6DNNuGrZLE"
                            className="!w-8 !h-8"
                        />

                        <ExpandMore className="text-muted-foreground" />
                    </Stack>
                </Box>
            </Box>

            {/* MAIN */}

            <Box component="main" className="pt-32 lg:pt-36">
                <Box className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-16 py-10">

                    {/* BREADCRUMB */}

                    <Stack
                        direction="row"
                        alignItems="center"
                        flexWrap="wrap"
                        spacing={1}
                        className="mb-8"
                    >
                        <SmallLabel className="text-muted-foreground">
                            Catalog
                        </SmallLabel>

                        <ChevronRight fontSize="small" className="text-muted-foreground" />

                        <SmallLabel className="text-muted-foreground">
                            Edition N°04
                        </SmallLabel>

                        <ChevronRight fontSize="small" className="text-muted-foreground" />

                        <SmallLabel className="text-primary font-semibold">
                            Archival Acquisition
                        </SmallLabel>
                    </Stack>

                    {/* CHECKOUT GRID */}

                    <Box className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

                        {/* LEFT COLUMN */}

                        <Stack spacing={3} className="lg:col-span-5">

                            {/* PRODUCT SUMMARY */}

                            <Paper
                                elevation={0}
                                className="!bg-card !text-card-foreground !rounded-xl !p-5 sm:!p-6"
                            >
                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    flexWrap="wrap"
                                    gap={1}
                                    className="pb-5"
                                >
                                    <SmallLabel className="text-muted-foreground">
                                        Selected Object
                                    </SmallLabel>

                                    <Box className="bg-muted rounded-full px-3 py-1">
                                        <SmallLabel className="text-primary">
                                            {selectedProduct.edition || "Selected Product"} • Ref. #{selectedProduct.id || selectedProduct._id || "—"}
                                        </SmallLabel>
                                    </Box>
                                </Stack>

                                <Stack direction="row" spacing={2} alignItems="flex-start">
                                    <Box className="relative w-28 h-36 shrink-0 overflow-hidden rounded-lg bg-muted group">
                                        {selectedProduct.image || selectedProduct.imageUrl ? (
                                            <Box
                                                component="img"
                                                src={selectedProduct.image || selectedProduct.imageUrl}
                                                alt={selectedProduct.name || "Selected product"}
                                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                            />
                                        ) : (
                                            <Box className="w-full h-full flex items-center justify-center text-xs text-muted-foreground">
                                                No image
                                            </Box>
                                        )}

                                        <Box className="absolute top-2 left-2 bg-primary/90 text-primary-foreground px-2 py-1 rounded">
                                            <SmallLabel>{selectedProduct.badge || "Selected"}</SmallLabel>
                                        </Box>
                                    </Box>

                                    <Stack
                                        flex={1}
                                        justifyContent="space-between"
                                        className="min-h-36"
                                    >
                                        <Box>
                                            <SmallLabel className="text-secondary">
                                                {selectedProduct.category || "Product"}
                                            </SmallLabel>

                                            <Typography className="font-display text-lg sm:text-xl leading-tight text-primary mt-1">
                                                {selectedProduct.name || "No product selected"}
                                            </Typography>

                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                flexWrap="wrap"
                                                spacing={1}
                                                className="mt-2"
                                            >
                                                <Box className="w-2.5 h-2.5 rounded-full bg-[#E6E1DA]" />

                                                <Typography className="text-xs text-muted-foreground">
                                                    {selectedProduct.color || "Color not selected"}
                                                </Typography>

                                                <Typography className="text-xs text-muted-foreground">
                                                    /
                                                </Typography>

                                                <Typography className="text-xs text-primary">
                                                    Size {selectedProduct.size || "—"}
                                                </Typography>

                                                <Typography className="text-xs text-muted-foreground">
                                                    / Qty {productQuantity}
                                                </Typography>
                                            </Stack>
                                        </Box>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="baseline"
                                            className="pt-3"
                                        >
                                            <SmallLabel className="text-muted-foreground">
                                                Acquisition Value
                                            </SmallLabel>

                                            <Typography className="font-display text-xl text-primary">
                                                {formatPrice(subtotal)}
                                            </Typography>
                                        </Stack>
                                    </Stack>
                                </Stack>

                                {/* ACCOUNTING */}

                                <Box className="mt-6 pt-5 bg-muted/60 -mx-5 sm:-mx-6 px-5 sm:px-6 pb-2">
                                    <Stack spacing={1.5}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Typography className="text-sm text-muted-foreground">
                                                Subtotal Value
                                            </Typography>
                                            <Typography className="text-sm text-primary font-medium">
                                                {formatPrice(subtotal)}
                                            </Typography>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            gap={1}
                                        >
                                            <Stack direction="row" alignItems="center" spacing={1}>
                                                <Typography className="text-sm text-muted-foreground">
                                                    Express Insured Courier
                                                </Typography>
                                                <VerifiedUserOutlined
                                                    fontSize="small"
                                                    className="text-muted-foreground"
                                                />
                                            </Stack>

                                            <Typography className="text-xs text-secondary font-semibold uppercase">
                                                Complimentary ($0)
                                            </Typography>
                                        </Stack>

                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                        >
                                            <Typography className="text-sm text-muted-foreground">
                                                Import Duties & Archival VAT
                                            </Typography>
                                            <Typography className="text-sm text-primary">
                                                Included ($0)
                                            </Typography>
                                        </Stack>

                                        <Divider className="!border-border !my-2" />

                                        <Box className="bg-tertiary-light/40 -mx-5 sm:-mx-6 px-5 sm:px-6 py-4 rounded-b-lg">
                                            <Stack
                                                direction="row"
                                                justifyContent="space-between"
                                                alignItems="center"
                                            >
                                                <Box>
                                                    <SmallLabel className="text-primary font-semibold">
                                                        Total Settlement
                                                    </SmallLabel>
                                                    <Typography className="text-[10px] text-muted-foreground mt-1">
                                                        Guaranteed landed quote
                                                    </Typography>
                                                </Box>

                                                <Box className="text-right">
                                                    <Typography className="font-display text-3xl text-primary">
                                                        {formatPrice(subtotal)}
                                                    </Typography>
                                                    <SmallLabel className="text-muted-foreground">
                                                        {currency}
                                                    </SmallLabel>
                                                </Box>
                                            </Stack>
                                        </Box>
                                    </Stack>
                                </Box>
                            </Paper>

                            {/* AUTHENTICITY CERTIFICATE */}

                            <Paper
                                elevation={0}
                                className="!bg-tertiary-light !rounded-xl !p-5"
                            >
                                <Stack direction="row" spacing={2}>
                                    <Avatar className="!w-12 !h-12 !bg-secondary !text-white">
                                        <WorkspacePremiumOutlined fontSize="large" />
                                    </Avatar>

                                    <Box flex={1}>
                                        <Stack
                                            direction="row"
                                            justifyContent="space-between"
                                            alignItems="center"
                                            flexWrap="wrap"
                                            gap={1}
                                        >
                                            <SmallLabel className="text-secondary font-semibold">
                                                Archival Provenance Guarantee
                                            </SmallLabel>

                                            <SmallLabel className="text-muted-foreground">
                                                CERT: #AT-04-8921
                                            </SmallLabel>
                                        </Stack>

                                        <Typography className="font-display text-xl text-primary mt-2">
                                            Serialized Certificate of Authenticity
                                        </Typography>

                                        <Typography className="text-body-sm text-sm text-muted-foreground mt-2 leading-relaxed">
                                            Hand-inscribed by the Parisian atelier master.
                                            Includes physical watermark parchment, NFC ledger
                                            tag inside the inner lining, and registered archival
                                            ownership deed.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Paper>

                            {/* CONCIERGE PERK */}

                            <Paper
                                elevation={0}
                                className="!bg-primary !text-primary-foreground !rounded-xl !p-5 overflow-hidden relative"
                            >
                                <Box className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-white/5" />

                                <Stack direction="row" spacing={2} alignItems="center">
                                    <DryCleaningOutlined className="!text-accent-foreground !text-3xl shrink-0" />

                                    <Box>
                                        <SmallLabel className="text-accent-foreground">
                                            Edition N°04 Privilege
                                        </SmallLabel>

                                        <Typography className="text-sm text-primary-foreground mt-1 leading-relaxed">
                                            <strong className="font-semibold">
                                                Complimentary White-Glove Fitting Consultation
                                            </strong>{" "}
                                            included. A private atelier stylist will coordinate
                                            garment steaming and minor architectural tailoring
                                            at your residence.
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Paper>

                            {/* MATERIAL INTEGRITY */}

                            <Paper
                                elevation={0}
                                className="!bg-card !rounded-xl !p-5"
                            >
                                <SmallLabel className="text-muted-foreground">
                                    Material Integrity
                                </SmallLabel>

                                <Box className="grid grid-cols-2 gap-3 mt-4">
                                    <Box className="bg-muted p-3 rounded">
                                        <SmallLabel className="text-muted-foreground">
                                            Yarn Source
                                        </SmallLabel>

                                        <Typography className="text-sm text-primary font-medium mt-1">
                                            Biella, Piedmont, Italy
                                        </Typography>
                                    </Box>

                                    <Box className="bg-muted p-3 rounded">
                                        <SmallLabel className="text-muted-foreground">
                                            Fiber Weight
                                        </SmallLabel>

                                        <Typography className="text-sm text-primary font-medium mt-1">
                                            420 g/m² Double Wool
                                        </Typography>
                                    </Box>
                                </Box>
                            </Paper>
                        </Stack>

                        {/* RIGHT COLUMN */}

                        <Stack spacing={3} className="lg:col-span-7">

                            <Paper
                                elevation={0}
                                className="!bg-card !rounded-xl !p-5 sm:!p-7"
                            >

                                {/* EXPRESS PAYMENT */}

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    justifyContent="space-between"
                                    className="mb-5"
                                >
                                    <SmallLabel className="text-muted-foreground font-semibold">
                                        Direct Express Settlement
                                    </SmallLabel>

                                    <Stack direction="row" alignItems="center" spacing={0.5}>
                                        <BoltOutlined className="!text-secondary !text-base" />
                                        <SmallLabel className="text-muted-foreground">
                                            Instant Dispatch
                                        </SmallLabel>
                                    </Stack>
                                </Stack>

                                <Box className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                                    <Button
                                        fullWidth
                                        className="!h-12 !bg-primary !text-primary-foreground hover:!bg-secondary !rounded !normal-case"
                                    >
                                        <Typography className="font-label-md text-xs uppercase tracking-wider font-semibold">
                                            Apple Pay
                                        </Typography>
                                    </Button>

                                    <Button
                                        fullWidth
                                        className="!h-12 !bg-[#5A31F4] !text-white hover:!brightness-110 !rounded !normal-case"
                                    >
                                        <Typography className="font-label-md text-xs font-bold italic tracking-wider">
                                            shop<span className="font-normal not-italic">Pay</span>
                                        </Typography>
                                    </Button>

                                    <Button
                                        fullWidth
                                        className="!h-12 !bg-tertiary-light !text-primary hover:!bg-muted !rounded !normal-case"
                                    >
                                        <Typography className="font-label-md text-xs uppercase tracking-wider font-semibold">
                                            Google Pay
                                        </Typography>
                                    </Button>
                                </Box>

                                {/* DIVIDER */}

                                <Stack
                                    direction="row"
                                    alignItems="center"
                                    spacing={2}
                                    className="my-7"
                                >
                                    <Divider className="!flex-1 !border-border" />

                                    <SmallLabel className="text-muted-foreground text-center">
                                        Or Complete with Archival Billing
                                    </SmallLabel>

                                    <Divider className="!flex-1 !border-border" />
                                </Stack>

                                {/* CHECKOUT FORM */}

                                <Box
                                    component="form"
                                    onSubmit={handleAcquisition}
                                    className="flex flex-col gap-8"
                                >

                                    {/* STEP 1 */}

                                    <Stack spacing={2}>
                                        <SectionHeading
                                            number="01"
                                            title="Contact Dispatch"
                                            right={
                                                <Typography className="text-xs text-muted-foreground">
                                                    Member checkout active
                                                </Typography>
                                            }
                                        />

                                        <Field
                                            name="email"
                                            label="Correspondence Email (Courier Real-Time Tracking)"
                                            type="email"
                                            defaultValue="julian.vane@archival-vault.ch"
                                            required
                                            slotProps={{
                                                input: {
                                                    endAdornment: (
                                                        <InputAdornment position="end">
                                                            <CheckCircle className="!text-secondary" />
                                                        </InputAdornment>
                                                    ),
                                                },
                                            }}
                                        />

                                        <FormControlLabel
                                            control={
                                                <Checkbox
                                                    checked={smsEnabled}
                                                    onChange={(e) => setSmsEnabled(e.target.checked)}
                                                    size="small"
                                                    sx={{
                                                        color: "#A09C94",
                                                        "&.Mui-checked": {
                                                            color: "#C85A32",
                                                        },
                                                    }}
                                                />
                                            }
                                            label={
                                                <Typography className="text-sm text-muted-foreground">
                                                    Send private dispatch milestone alerts via SMS
                                                    (+1 415 ••• ••89)
                                                </Typography>
                                            }
                                        />
                                    </Stack>

                                    {/* STEP 2 */}

                                    <Stack spacing={2}>
                                        <SectionHeading
                                            number="02"
                                            title="Consignment Destination"
                                            right={
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={0.5}
                                                >
                                                    <FlightTakeoffOutlined className="!text-secondary !text-base" />
                                                    <SmallLabel className="text-secondary">
                                                        Courier Available
                                                    </SmallLabel>
                                                </Stack>
                                            }
                                        />

                                        <Stack spacing={0.75}>
                                            <Typography className="font-label-sm text-label-sm uppercase tracking-wider text-muted-foreground">
                                                Country / Sovereign Territory
                                            </Typography>

                                            <TextField
                                                select
                                                name="country"
                                                fullWidth
                                                defaultValue={countries[0]}
                                                size="medium"
                                                sx={{
                                                    "& .MuiOutlinedInput-root": {
                                                        height: 48,
                                                        backgroundColor: "#242424",
                                                        borderRadius: "5px",
                                                        color: "#FAF9F5",
                                                        fontSize: "0.875rem",
                                                        "& fieldset": {
                                                            borderColor: "#35332F",
                                                        },
                                                        "&:hover fieldset": {
                                                            borderColor: "#C85A32",
                                                        },
                                                        "&.Mui-focused fieldset": {
                                                            borderColor: "#C85A32",
                                                        },
                                                    },
                                                }}
                                            >
                                                {countries.map((country) => (
                                                    <MenuItem key={country} value={country}>
                                                        {country}
                                                    </MenuItem>
                                                ))}
                                            </TextField>
                                        </Stack>

                                        <Box className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <Field
                                                name="firstName"
                                                label="First Name"
                                                defaultValue="Julian"
                                                required
                                            />

                                            <Field
                                                name="lastName"
                                                label="Last Name"
                                                defaultValue="Vane"
                                                required
                                            />
                                        </Box>

                                        <Field
                                            name="streetAddress"
                                            label="Street Address & Residence"
                                            defaultValue="742 Evergreen Terrace, Residence 4B"
                                            required
                                        />

                                        <Box className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                            <Field
                                                name="city"
                                                label="City"
                                                defaultValue="San Francisco"
                                                required
                                            />

                                            <Field
                                                name="state"
                                                label="State / Region"
                                                defaultValue="CA"
                                                required
                                            />

                                            <Field
                                                name="postalCode"
                                                label="Postal Code"
                                                defaultValue="94102"
                                                required
                                            />
                                        </Box>
                                    </Stack>

                                    {/* STEP 3 */}

                                    <Stack spacing={2}>
                                        <SectionHeading
                                            number="03"
                                            title="Payment Settlement"
                                            right={
                                                <Box className="bg-muted px-2 py-1 rounded flex items-center gap-1">
                                                    <LockOutlined className="!text-secondary !text-sm" />
                                                    <SmallLabel className="text-muted-foreground">
                                                        256-bit Swiss Encrypted Vault
                                                    </SmallLabel>
                                                </Box>
                                            }
                                        />

                                        <Paper
                                            elevation={0}
                                            className="!bg-muted !rounded-lg !p-4"
                                        >
                                            <Stack spacing={2}>
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    justifyContent="space-between"
                                                >
                                                    <SmallLabel className="text-muted-foreground">
                                                        Secured Card Entry
                                                    </SmallLabel>

                                                    <Stack direction="row" spacing={1.5}>
                                                        {["VISA", "MC", "AMEX"].map((brand) => (
                                                            <Typography
                                                                key={brand}
                                                                className="text-[11px] font-mono tracking-widest text-muted-foreground"
                                                            >
                                                                {brand}
                                                            </Typography>
                                                        ))}
                                                    </Stack>
                                                </Stack>

                                                <Field
                                                    placeholder="Card Number"
                                                    slotProps={{
                                                        input: {
                                                            endAdornment: (
                                                                <InputAdornment position="end">
                                                                    <CreditCardOutlined className="text-muted-foreground" />
                                                                </InputAdornment>
                                                            ),
                                                        },
                                                    }}
                                                />

                                                <Box className="grid grid-cols-2 gap-3">
                                                    <Field
                                                        placeholder="MM / YY"
                                                    />

                                                    <Field
                                                        placeholder="CVC"
                                                        type="password"
                                                        slotProps={{
                                                            htmlInput: {
                                                                maxLength: 4,
                                                            },
                                                            input: {
                                                                endAdornment: (
                                                                    <InputAdornment position="end">
                                                                        <InfoOutlinedIcon className="text-muted-foreground" />
                                                                    </InputAdornment>
                                                                ),
                                                            },
                                                        }}
                                                    />
                                                </Box>
                                            </Stack>
                                        </Paper>
                                    </Stack>

                                    {/* ACQUISITION BUTTON */}

                                    <Button
                                        type="submit"
                                        fullWidth
                                        disabled={paymentStatus === "loading"}
                                        className="!min-h-14 !px-5 !bg-primary !text-primary-foreground hover:!bg-secondary !rounded !shadow-md !normal-case disabled:!opacity-70"
                                    >
                                        {paymentStatus === "loading" ? (
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="center"
                                                spacing={1.5}
                                            >
                                                <Box className="w-5 h-5 rounded-full border-2 border-primary-foreground border-t-transparent animate-spin" />

                                                <SmallLabel className="text-primary-foreground">
                                                    Inscribing Archival Ledger...
                                                </SmallLabel>
                                            </Stack>
                                        ) : paymentStatus === "demo" ? (
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="center"
                                                spacing={1}
                                            >
                                                <CheckCircle className="!text-success" />

                                                <SmallLabel className="text-primary-foreground">
                                                    Demo Complete — No Payment Processed
                                                </SmallLabel>
                                            </Stack>
                                        ) : (
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="space-between"
                                                width="100%"
                                            >
                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={1}
                                                >
                                                    <LockOutlined className="!text-accent-foreground" />

                                                    <SmallLabel className="text-primary-foreground font-semibold">
                                                        Authorize & Complete Acquisition
                                                    </SmallLabel>
                                                </Stack>

                                                <Stack
                                                    direction="row"
                                                    alignItems="center"
                                                    spacing={1}
                                                >
                                                    <Typography className="font-display text-xl text-primary-foreground">
                                                        {formatPrice(subtotal)}
                                                    </Typography>

                                                    <ArrowForward />
                                                </Stack>
                                            </Stack>
                                        )}
                                    </Button>

                                    {paymentStatus === "demo" && (
                                        <Typography className="text-xs text-warning text-center">
                                            This is a frontend demonstration. Connect a payment
                                            provider and backend before accepting real payments.
                                        </Typography>
                                    )}

                                    {/* REASSURANCE PILLARS */}

                                    <Box className="grid grid-cols-3 gap-2">
                                        {[
                                            {
                                                icon: <CachedOutlined />,
                                                title: "Free 30-Day Returns",
                                                description: "Pre-paid insured slip",
                                            },
                                            {
                                                icon: <SpaOutlined />,
                                                title: "Climate-Neutral Freight",
                                                description: "Direct ledger offset",
                                            },
                                            {
                                                icon: <Inventory2Outlined />,
                                                title: "Bespoke Casket Box",
                                                description: "Solid cedarwood crate",
                                            },
                                        ].map((item) => (
                                            <Stack
                                                key={item.title}
                                                alignItems="center"
                                                spacing={0.75}
                                                className="bg-muted/50 rounded p-2 text-center"
                                            >
                                                <Box className="text-secondary">
                                                    {item.icon}
                                                </Box>

                                                <Typography className="text-[10px] font-semibold uppercase tracking-wider text-primary leading-tight">
                                                    {item.title}
                                                </Typography>

                                                <Typography className="text-[10px] text-muted-foreground leading-tight">
                                                    {item.description}
                                                </Typography>
                                            </Stack>
                                        ))}
                                    </Box>
                                </Box>

                                {checkoutData && (
                                    <Paper
                                        elevation={0}
                                        className="!mt-5 !bg-muted !rounded-xl !p-5 sm:!p-6"
                                    >
                                        <Stack spacing={2}>
                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="space-between"
                                                flexWrap="wrap"
                                                gap={1}
                                            >
                                                <Typography className="font-display text-xl text-primary">
                                                    Order Details
                                                </Typography>
                                                <SmallLabel className="text-secondary">
                                                    {paymentStatus === "demo" ? "Demo Submitted" : "Order Created"}
                                                </SmallLabel>
                                            </Stack>

                                            <Typography className="text-xs text-muted-foreground break-all">
                                                Order ID: {checkoutData.orderId}
                                            </Typography>

                                            <Divider className="!border-border" />

                                            <Stack spacing={1}>
                                                <SmallLabel className="text-muted-foreground">Customer</SmallLabel>
                                                <Typography className="text-sm text-primary">
                                                    {checkoutData.customer.firstName} {checkoutData.customer.lastName}
                                                </Typography>
                                                <Typography className="text-sm text-muted-foreground">
                                                    {checkoutData.customer.email}
                                                </Typography>
                                            </Stack>

                                            <Divider className="!border-border" />

                                            <Stack spacing={1}>
                                                <SmallLabel className="text-muted-foreground">Shipping Address</SmallLabel>
                                                <Typography className="text-sm text-primary">
                                                    {checkoutData.shippingAddress.street}
                                                </Typography>
                                                <Typography className="text-sm text-muted-foreground">
                                                    {checkoutData.shippingAddress.city}, {checkoutData.shippingAddress.state} {checkoutData.shippingAddress.postalCode}
                                                </Typography>
                                                <Typography className="text-sm text-muted-foreground">
                                                    {checkoutData.shippingAddress.country}
                                                </Typography>
                                            </Stack>

                                            <Divider className="!border-border" />

                                            <Stack spacing={1}>
                                                <SmallLabel className="text-muted-foreground">Product</SmallLabel>
                                                <Typography className="text-sm text-primary">
                                                    {checkoutData.product.name}
                                                </Typography>
                                                <Typography className="text-xs text-muted-foreground">
                                                    Ref. {checkoutData.product.id} · {checkoutData.product.color} · Size {checkoutData.product.size} · Qty {checkoutData.product.quantity}
                                                </Typography>
                                            </Stack>

                                            <Divider className="!border-border" />

                                            <Stack
                                                direction="row"
                                                alignItems="center"
                                                justifyContent="space-between"
                                                gap={2}
                                            >
                                                <Box>
                                                    <SmallLabel className="text-muted-foreground">Payment</SmallLabel>
                                                    <Typography className="text-sm text-primary capitalize">
                                                        {checkoutData.payment.method} · {checkoutData.payment.status}
                                                    </Typography>
                                                    <Typography className="text-xs text-muted-foreground">
                                                        SMS updates: {checkoutData.smsUpdates ? "Enabled" : "Disabled"}
                                                    </Typography>
                                                </Box>
                                                <Typography className="font-display text-2xl text-primary">
                                                    {new Intl.NumberFormat("en-US", {
                                                        style: "currency",
                                                        currency: checkoutData.currency,
                                                    }).format(checkoutData.total)}
                                                </Typography>
                                            </Stack>

                                            <Typography className="text-[11px] text-muted-foreground">
                                                Created: {new Date(checkoutData.createdAt).toLocaleString()}
                                            </Typography>
                                        </Stack>
                                    </Paper>
                                )}
                            </Paper>

                            {/* CONCIERGE SUPPORT */}

                            <Paper
                                elevation={0}
                                className="!bg-card !rounded-xl !p-5"
                            >
                                <Stack
                                    direction={{ xs: "column", sm: "row" }}
                                    alignItems={{ xs: "flex-start", sm: "center" }}
                                    justifyContent="space-between"
                                    spacing={2}
                                >
                                    <Stack direction="row" spacing={1.5} alignItems="center">
                                        <SupportAgentOutlined className="!text-primary !text-2xl" />

                                        <Box>
                                            <SmallLabel className="text-primary font-semibold">
                                                Need Private Acquisition Support?
                                            </SmallLabel>

                                            <Typography className="text-sm text-muted-foreground mt-1">
                                                Our Geneva Concierge Desk is on standby for wire
                                                transfers and custom delivery requests.
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    <Button
                                        className="!text-secondary !underline !underline-offset-4 !text-xs !uppercase !tracking-wider !shrink-0"
                                    >
                                        Open Signal Chat →
                                    </Button>
                                </Stack>
                            </Paper>
                        </Stack>
                    </Box>
                </Box>
            </Box>

            {/* FOOTER */}

            <Box
                component="footer"
                className="bg-card mt-12 border-t border-border"
            >
                <Box className="max-w-[1680px] mx-auto px-6 lg:px-16 py-16">

                    <Box className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">

                        {/* BRAND */}

                        <Stack spacing={3} className="md:col-span-5">
                            <Typography className="font-display text-3xl text-primary">
                                ATELIER
                            </Typography>

                            <Typography className="text-sm text-muted-foreground max-w-md leading-relaxed">
                                A digital salon dedicated to tactile luxury, collectible
                                design, and archival editions. Published bi-annually with
                                global atelier distribution.
                            </Typography>

                            <Box className="pt-2">
                                <SmallLabel className="text-muted-foreground">
                                    Dispatch Journal
                                </SmallLabel>

                                <Stack
                                    direction="row"
                                    spacing={1}
                                    className="mt-3 max-w-md"
                                >
                                    <TextField
                                        fullWidth
                                        placeholder="Enter your correspondence email"
                                        type="email"
                                        size="small"
                                        sx={{
                                            "& .MuiOutlinedInput-root": {
                                                backgroundColor: "#242424",
                                                color: "#FAF9F5",
                                                fontSize: "0.8rem",
                                                "& fieldset": {
                                                    borderColor: "#35332F",
                                                },
                                                "&.Mui-focused fieldset": {
                                                    borderColor: "#C85A32",
                                                },
                                            },
                                        }}
                                    />

                                    <Button className="!bg-primary !text-primary-foreground hover:!bg-secondary !px-4 !text-xs !font-semibold !uppercase !tracking-wider">
                                        Subscribe
                                    </Button>
                                </Stack>
                            </Box>
                        </Stack>

                        {/* CURATION */}

                        <Stack spacing={2} className="md:col-span-2">
                            <SmallLabel className="text-primary">
                                Curation
                            </SmallLabel>

                            {[
                                "Haute Joaillerie",
                                "Architectural Objects",
                                "Editions N°01–N°04",
                                "Monographs",
                            ].map((item) => (
                                <Typography
                                    key={item}
                                    className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Stack>

                        {/* CONCIERGE */}

                        <Stack spacing={2} className="md:col-span-2">
                            <SmallLabel className="text-primary">
                                Concierge
                            </SmallLabel>

                            {[
                                "Courier & Delivery",
                                "White-Glove Assembly",
                                "Certificate of Origin",
                                "Private Viewing",
                            ].map((item) => (
                                <Typography
                                    key={item}
                                    className="text-sm text-muted-foreground hover:text-primary cursor-pointer transition-colors"
                                >
                                    {item}
                                </Typography>
                            ))}
                        </Stack>

                        {/* COMMITMENT */}

                        <Stack spacing={2} className="md:col-span-3">
                            <SmallLabel className="text-primary">
                                Commitment
                            </SmallLabel>

                            <Typography className="text-sm text-muted-foreground leading-relaxed">
                                Our environmental ledger tracks closed-loop material
                                cycles, carbon-neutral artisan freight, and single-estate
                                mineral provenance.
                            </Typography>

                            <Typography className="text-xs uppercase tracking-wider underline underline-offset-4 text-primary hover:text-secondary cursor-pointer pt-2">
                                Review 2024 Ledger →
                            </Typography>
                        </Stack>
                    </Box>

                    {/* COPYRIGHT */}

                    <Divider className="!border-border !my-10" />

                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        alignItems="center"
                        justifyContent="space-between"
                        spacing={3}
                    >
                        <SmallLabel className="text-muted-foreground">
                            © 2025 ATELIER EDITIONS LLC. ALL RIGHTS RESERVED.
                        </SmallLabel>

                        <Stack direction="row" spacing={3}>
                            {["PARIS", "KYOTO", "ZÜRICH", "NEW YORK"].map((city) => (
                                <SmallLabel
                                    key={city}
                                    className="text-muted-foreground"
                                >
                                    {city}
                                </SmallLabel>
                            ))}
                        </Stack>
                    </Stack>
                </Box>
            </Box>
        </Box>
    );
}
