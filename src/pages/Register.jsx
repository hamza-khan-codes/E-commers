
import { useEffect, useRef, useState } from "react";

import {
    Alert,
    Avatar,
    Box,
    Button,
    Checkbox,
    FormControlLabel,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    AlternateEmail,
    East,
    LockClock,
    Visibility,
    VisibilityOff,
    AddAPhoto,
    Delete,
} from "@mui/icons-material";
import { registerUser } from "../controllers/user.controller";
import { useNavigate } from "react-router";
import { ROUTES } from "../constants/routes.constant";

const interests = [
    "Haute Joaillerie",
    "Bespoke Outerwear",
    "Architectural Objects",
    "Limited Ceramic Prints",
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const inputSx = {
    "& .MuiOutlinedInput-root": {
        height: 48,
        backgroundColor: "var(--color-muted)",
        color: "var(--color-foreground)",
        borderRadius: "8px",
        fontFamily: "var(--font-sans)",
        fontSize: "0.9375rem",

        "& fieldset": {
            borderColor: "var(--color-border)",
        },

        "&:hover fieldset": {
            borderColor: "var(--color-tertiary)",
        },

        "&.Mui-focused fieldset": {
            borderColor: "var(--color-secondary)",
            borderWidth: "1px",
        },
    },

    "& .MuiInputBase-input": {
        padding: "12px 16px",

        "&::placeholder": {
            color: "var(--color-muted-foreground)",
            opacity: 1,
        },
    },
};

export default function Register() {
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [password, setPassword] = useState("");
    const [profileImage, setProfileImage] = useState(null);
    const [profilePreview, setProfilePreview] = useState("");
    const fileInputRef = useRef(null);
    const [selectedInterests, setSelectedInterests] = useState([
        "Haute Joaillerie",
    ]);

    const navigate = useNavigate()


    // Generate and clean up profile image preview URL
    useEffect(() => {
        if (!profileImage) {
            setProfilePreview("");
            return;
        }

        const imageUrl = URL.createObjectURL(profileImage);
        setProfilePreview(imageUrl);

        return () => URL.revokeObjectURL(imageUrl);
    }, [profileImage]);

    // Password strength
    const passwordScore = [
        password.length >= 8,
        /[A-Z]/.test(password),
        /[0-9]/.test(password),
        /[^A-Za-z0-9]/.test(password),
    ].filter(Boolean).length;

    const strengthLabel =
        password.length === 0
            ? "Security: Standard"
            : passwordScore >= 4
                ? "Security: Archival Grade"
                : passwordScore >= 3
                    ? "Security: Elevated"
                    : "Security: Developing";

    const strengthColor =
        passwordScore >= 4
            ? "bg-primary"
            : passwordScore >= 3
                ? "bg-secondary"
                : "bg-secondary/70";

    // Profile image selection
    const handleImageChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file.");
            event.target.value = "";
            return;
        }

        if (file.size > MAX_IMAGE_SIZE) {
            setError("Profile image must be smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        setError("");
        setProfileImage(file);
    };

    // Remove selected profile image
    const handleRemoveImage = () => {
        setProfileImage(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Interests selection
    const toggleInterest = (interest) => {
        setSelectedInterests((prev) =>
            prev.includes(interest)
                ? prev.filter((item) => item !== interest)
                : [...prev, interest]
        );
    };

    // Registration submission
    const handleSubmit = (event) => {
        event.preventDefault();
        setError("");

        try {
            const form = event.currentTarget;

            const formData = {
                firstName: form.firstName.value.trim(),
                lastName: form.lastName.value.trim(),
                email: form.email.value.trim(),
                password,
                profileImage,
                interests: selectedInterests,
            };

            console.log("Registration Data:", formData);
            console.log("Registration Data on DB:", registerUser(formData));
            setTimeout(() => {
                navigate(ROUTES.COLLECTION)
            },100)
            

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    return (
        <Box className="min-h-screen w-full bg-background font-sans text-foreground">
            <Box className="grid min-h-screen w-full grid-cols-1 bg-background lg:grid-cols-12">

                {/* LEFT EDITORIAL PANEL */}
                <Box
                    component="section"
                    className="relative hidden flex-col justify-between overflow-hidden bg-card p-12 xl:p-16 lg:col-span-7 lg:flex"
                >
                    <Box
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out hover:scale-105"
                        sx={{
                            backgroundImage:
                                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDy1YhXTni397ybjxJ9ZtL9_ujajlYFtGOwKISzoHtMAbvrZQmXAxZ3lIqEvJtioCoznGnnbx-6veGQAuyzF7sQmrfSA98VLGzBlaBNZqk7WxhcM9Ty24EQVYp8SlzdCALaDrAyAsl5eTFEQRMocNTcTUrj6-bxtgqkNhE4DasQWTJia_dpZyuhl6ZaaLUBE9d_39Th9OvIqEonByRcA00jbLQOpVwPRgWqEpJ-T1I')",
                        }}
                    />

                    <Box className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-dark/20" />
                    <Box className="absolute inset-0 bg-secondary/10 mix-blend-overlay" />

                    {/* Top Metadata */}
                    <Box className="relative z-10 flex w-full items-center justify-between text-foreground">
                        <Box className="flex items-center gap-3">
                            <Box className="h-2 w-2 rounded-full bg-secondary" />

                            <Typography className="text-label-sm font-semibold uppercase tracking-widest text-foreground">
                                Private Ledger • N° 04
                            </Typography>
                        </Box>

                        <Typography className="text-label-sm uppercase tracking-wider text-foreground/80">
                            Paris — Kyoto — Zürich
                        </Typography>
                    </Box>

                    {/* Center Content */}
                    <Box className="relative z-10 my-auto max-w-lg">
                        <Box className="mb-8 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-dark/30 px-3 py-1 text-foreground backdrop-blur-md">
                            <LockClock fontSize="small" />

                            <Typography className="text-label-sm uppercase tracking-wider">
                                Curated Allocation 2025
                            </Typography>
                        </Box>

                        <Box className="mb-8 h-px w-16 bg-foreground/40" />

                        <Typography className="font-display text-display-lg leading-tight italic text-foreground">
                            “Membership grants priority allocation to numbered runs,
                            private showroom appointments, and serialized physical
                            certificates.”
                        </Typography>
                    </Box>

                    {/* Bottom Metadata */}
                    <Box className="relative z-10 flex items-end justify-between border-t border-foreground/20 pt-8 text-foreground">
                        <Box className="space-y-1">
                            <Typography className="text-label-sm uppercase tracking-widest text-foreground/70">
                                Archive Reference
                            </Typography>

                            <Typography className="text-body-sm font-light">
                                Series IV: Tactile Permanence (Vol. II)
                            </Typography>
                        </Box>

                        <Box className="flex items-center gap-4 text-foreground/60">
                            <Typography className="text-label-sm">
                                48°51&apos;24″ N
                            </Typography>

                            <Box className="h-1 w-1 rounded-full bg-foreground/40" />

                            <Typography className="text-label-sm">
                                2°21&apos;07″ E
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* RIGHT REGISTRATION PANEL */}
                <Box
                    component="section"
                    className="relative flex flex-col justify-between overflow-y-auto bg-background p-8 sm:p-12 xl:p-16 lg:col-span-5"
                >
                    {/* Top Navigation */}
                    <Box className="flex items-center justify-between pb-8">
                        <Button
                            startIcon={<ArrowBack />}
                            className="!min-w-0 !p-0 !text-muted-foreground hover:!text-secondary"
                            href="#"
                        >
                            <span className="text-label-sm uppercase tracking-wider">
                                Return to Gallery
                            </span>
                        </Button>

                        <Typography className="text-label-sm uppercase tracking-widest text-muted-foreground/60">
                            Stage 01/02
                        </Typography>
                    </Box>

                    {/* Registration Form */}
                    <Box className="my-auto mx-auto w-full max-w-xl py-6">

                        {/* Header */}
                        <Box className="mb-10">
                            <Typography className="mb-3 block text-label-sm font-semibold uppercase tracking-widest text-secondary">
                                Client Dossier
                            </Typography>

                            <Typography
                                component="h1"
                                className="mb-3 font-display text-display-lg leading-tight tracking-tight text-foreground"
                            >
                                Establish Your Atelier Account
                            </Typography>

                            <Typography className="text-body-md leading-relaxed text-muted-foreground">
                                Join our private circle of collectors and receive advance
                                notification of Edition drops.
                            </Typography>
                        </Box>

                        <Box
                            component="form"
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >

                            {/* PROFILE IMAGE UPLOAD */}
                            <Box className="space-y-3">
                                <Typography className="text-label-sm uppercase tracking-wider text-muted-foreground">
                                    Profile Photograph
                                    <span className="ml-2 normal-case tracking-normal">
                                        (optional)
                                    </span>
                                </Typography>

                                <Box className="flex items-center gap-5 rounded-xl border border-border bg-card p-4">

                                    {/* Image Preview */}
                                    <Avatar
                                        src={profilePreview || undefined}
                                        alt="Profile preview"
                                        sx={{
                                            width: 76,
                                            height: 76,
                                            bgcolor: "var(--color-muted)",
                                            color: "var(--color-muted-foreground)",
                                            border: "1px solid var(--color-border)",
                                        }}
                                    >
                                        {!profilePreview && (
                                            <AddAPhoto fontSize="medium" />
                                        )}
                                    </Avatar>

                                    {/* Upload Actions */}
                                    <Box className="min-w-0 flex-1 space-y-2">

                                        <Typography className="text-body-sm font-semibold text-foreground">
                                            {profileImage
                                                ? profileImage.name
                                                : "Choose your profile image"}
                                        </Typography>

                                        <Typography className="text-label-sm text-muted-foreground">
                                            JPG, PNG or WEBP · Maximum 5 MB
                                        </Typography>

                                        <Box className="flex flex-wrap items-center gap-3 pt-1">

                                            <Button
                                                component="label"
                                                variant="outlined"
                                                size="small"
                                                startIcon={<AddAPhoto />}
                                                className="!border-border !text-secondary hover:!border-secondary"
                                            >
                                                {profileImage ? "Change Image" : "Upload Image"}

                                                <input
                                                    ref={fileInputRef}
                                                    hidden
                                                    type="file"
                                                    name="profileImage"
                                                    accept="image/jpeg,image/png,image/webp"
                                                    onChange={handleImageChange}
                                                />
                                            </Button>

                                            {profileImage && (
                                                <Button
                                                    type="button"
                                                    size="small"
                                                    color="error"
                                                    startIcon={<Delete />}
                                                    onClick={handleRemoveImage}
                                                    className="!text-muted-foreground"
                                                >
                                                    Remove
                                                </Button>
                                            )}
                                        </Box>
                                    </Box>
                                </Box>
                            </Box>

                            {/* NAME FIELDS */}
                            <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <Box className="space-y-2">
                                    <label
                                        htmlFor="first-name"
                                        className="block text-label-sm uppercase tracking-wider text-muted-foreground"
                                    >
                                        First Name
                                    </label>

                                    <TextField
                                        id="first-name"
                                        name="firstName"
                                        placeholder="Eleanor"
                                        required
                                        fullWidth
                                        variant="outlined"
                                        sx={inputSx}
                                    />
                                </Box>

                                <Box className="space-y-2">
                                    <label
                                        htmlFor="last-name"
                                        className="block text-label-sm uppercase tracking-wider text-muted-foreground"
                                    >
                                        Last Name
                                    </label>

                                    <TextField
                                        id="last-name"
                                        name="lastName"
                                        placeholder="Vane"
                                        required
                                        fullWidth
                                        variant="outlined"
                                        sx={inputSx}
                                    />
                                </Box>
                            </Box>

                            {/* EMAIL */}
                            <Box className="space-y-2">
                                <label
                                    htmlFor="client-email"
                                    className="block text-label-sm uppercase tracking-wider text-muted-foreground"
                                >
                                    Email Address
                                </label>

                                <TextField
                                    id="client-email"
                                    name="email"
                                    type="email"
                                    onChange={()=>setError(null)}
                                    placeholder="e.vane@collection-privée.com"
                                    required
                                    fullWidth
                                    variant="outlined"
                                    sx={inputSx}
                                    slotProps={{
                                        input: {
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <AlternateEmail className="!text-muted-foreground" />
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />
                            </Box>

                            {/* PASSWORD */}
                            <Box className="space-y-2">
                                <Box className="flex items-center justify-between">
                                    <label
                                        htmlFor="client-password"
                                        className="block text-label-sm uppercase tracking-wider text-muted-foreground"
                                    >
                                        Create Passcode
                                    </label>

                                    <Button
                                        type="button"
                                        onClick={() => setShowPassword((prev) => !prev)}
                                        className="!min-w-0 !p-0 !text-label-sm !uppercase !tracking-wider !text-muted-foreground hover:!text-foreground"
                                    >
                                        {showPassword ? "Mask" : "Reveal"}
                                    </Button>
                                </Box>

                                <TextField
                                    id="client-password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••••••"
                                    required
                                    fullWidth
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    variant="outlined"
                                    sx={{
                                        ...inputSx,
                                        "& .MuiInputBase-input": {
                                            ...inputSx["& .MuiInputBase-input"],
                                            letterSpacing: "0.15em",
                                        },
                                    }}
                                    slotProps={{
                                        input: {
                                            endAdornment: (
                                                <InputAdornment position="end">
                                                    <IconButton
                                                        onClick={() => setShowPassword((prev) => !prev)}
                                                        edge="end"
                                                        size="small"
                                                        aria-label={
                                                            showPassword ? "Hide password" : "Show password"
                                                        }
                                                        className="!text-muted-foreground"
                                                    >
                                                        {showPassword ? (
                                                            <VisibilityOff fontSize="small" />
                                                        ) : (
                                                            <Visibility fontSize="small" />
                                                        )}
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        },
                                    }}
                                />

                                {/* STRENGTH METER */}
                                <Box className="space-y-1.5 pt-2">
                                    <Box className="grid h-1 grid-cols-4 gap-1.5">
                                        {[0, 1, 2, 3].map((index) => (
                                            <Box
                                                key={index}
                                                className={`h-full rounded-full transition-colors duration-300 ${index < passwordScore
                                                        ? strengthColor
                                                        : "bg-border"
                                                    }`}
                                            />
                                        ))}
                                    </Box>

                                    <Box className="flex items-center justify-between">
                                        <Typography className="text-label-sm tracking-normal text-muted-foreground">
                                            At least 8 characters, one symbol
                                        </Typography>

                                        <Typography
                                            className={`text-label-sm font-semibold uppercase tracking-wider ${passwordScore >= 3
                                                    ? "text-secondary"
                                                    : "text-muted-foreground"
                                                }`}
                                        >
                                            {strengthLabel}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Box>

                            {/* INTERESTS */}
                            <Box className="space-y-3 pt-2">
                                <Typography className="text-label-sm uppercase tracking-wider text-muted-foreground">
                                    Acquisition Interests{" "}
                                    <span className="font-normal normal-case text-muted-foreground">
                                        (select all that apply)
                                    </span>
                                </Typography>

                                <Box className="mt-2 flex flex-wrap gap-2">
                                    {interests.map((interest) => {
                                        const selected = selectedInterests.includes(interest);

                                        return (
                                            <Button
                                                key={interest}
                                                type="button"
                                                onClick={() => toggleInterest(interest)}
                                                className={`!rounded-full !px-3.5 !py-2 !text-label-sm !font-semibold !uppercase !tracking-wider !transition-all ${selected
                                                        ? "!bg-primary !text-primary-foreground"
                                                        : "!bg-muted !text-muted-foreground hover:!bg-tertiary-light"
                                                    }`}
                                            >
                                                {interest}
                                            </Button>
                                        );
                                    })}
                                </Box>
                            </Box>


                            {/* TERMS */}
                            <Box className="pt-1">
                                <Typography className="text-body-sm leading-relaxed text-muted-foreground">
                                    By creating an account, you accept the{" "}
                                    <a
                                        href="#"
                                        className="text-foreground underline underline-offset-4 transition-colors hover:text-secondary"
                                    >
                                        Atelier Terms of Acquisition
                                    </a>{" "}
                                    and{" "}
                                    <a
                                        href="#"
                                        className="text-foreground underline underline-offset-4 transition-colors hover:text-secondary"
                                    >
                                        Privacy Charter
                                    </a>
                                    .
                                </Typography>
                            </Box>

                            {/* ERROR */}
                            {error && (
                                <Alert
                                    severity="error"
                                    variant="filled"
                                    className="animate-shake"
                                    sx={{
                                        backgroundColor: "rgba(224, 90, 90, 0.15)",
                                        color: "var(--color-danger)",
                                        "& .MuiAlert-icon": {
                                            color: "var(--color-danger)",
                                        },
                                    }}
                                >
                                    {error}
                                </Alert>
                            )}

                            {/* SUBMIT */}
                            <Box className="pt-4">
                                <Button
                                    type="submit"
                                    fullWidth
                                    endIcon={<ArrowForward />}
                                    className="!h-12 !rounded-lg !bg-primary !px-8 !text-label-md !font-semibold !uppercase !tracking-widest !text-primary-foreground !shadow-md !transition-colors hover:!bg-secondary hover:!text-secondary-foreground"
                                >
                                    Establish Account &amp; Access Edition N°04
                                </Button>
                            </Box>
                        </Box>

                        {/* LOGIN */}
                        <Box className="mt-8 border-t border-border pt-6 text-center">
                            <Typography className="text-body-sm text-muted-foreground">
                                Already a client?

                                <a
                                    href="#"
                                    className="ml-2 inline-flex items-center gap-1 text-label-sm font-semibold uppercase tracking-wider text-secondary transition-colors hover:text-foreground"
                                >
                                    Sign in to your Salon
                                    <East fontSize="small" />
                                </a>
                            </Typography>
                        </Box>
                    </Box>

                    {/* FOOTER */}
                    <Box className="flex flex-wrap items-center justify-between gap-4 pt-6">
                        <Typography className="text-label-sm uppercase tracking-wider text-muted-foreground">
                            Atelier Haute Façade © 2025
                        </Typography>

                        <Box className="flex items-center gap-6">
                            {["Provenance", "Concierge", "Physical Salons"].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="text-label-sm uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {item}
                                </a>
                            ))}
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
