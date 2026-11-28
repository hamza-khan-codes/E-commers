
import { useState } from "react";

import {
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    InputAdornment,
    TextField,
    Typography,
    CircularProgress,
    Alert,
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    AlternateEmail,
    VerifiedUser,
    Visibility,
    VisibilityOff,
    CheckCircle,
    Lock,
} from "@mui/icons-material";
import { loginUser } from "../controllers/user.controller";
import { ROUTES } from "../constants/routes.constant";
import { useNavigate } from "react-router";

const fieldSx = {
    "& .MuiOutlinedInput-root": {
        height: 48,
        borderRadius: "8px",
        backgroundColor: "var(--color-muted)",
        color: "var(--color-foreground)",
        fontFamily: "var(--font-sans)",
        fontSize: "0.9375rem",

        "& fieldset": {
            borderColor: "var(--color-border)",
        },

        "&:hover fieldset": {
            borderColor: "var(--color-tertiary)",
        },

        "&.Mui-focused": {
            backgroundColor: "var(--color-card)",
        },

        "&.Mui-focused fieldset": {
            borderColor: "var(--color-ring)",
        },
    },

    "& .MuiInputBase-input::placeholder": {
        color: "var(--color-muted-foreground)",
        opacity: 1,
    },
};

const labelSx =
    "block font-label-sm text-label-sm uppercase tracking-wider text-muted-foreground";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(null)

    const navigate = useNavigate()

    // Form Data
    const [formData, setFormData] = useState({
        email: "",
        passcode: "",
        remember: false,
    });

    // Handle All Form Inputs
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    // Handle Form Submit
    const handleSubmit = (e) => {

        e.preventDefault();

        setLoading(true);
        setSuccess(false);

        // Access submitted form data
        console.log("Login Form Data:", formData);


        setTimeout(() => {

            try {
                setError(null)
                setLoading(false);
                setSuccess(true);
                console.log(
                    "is OK",
                    loginUser(formData)
                )
                setTimeout(() => {
                    setSuccess(false);
                    setTimeout(() => {
                        navigate(ROUTES.COLLECTION)
                    }, 100)
                }, 2000);
            } catch (error) {
                setError(error.message)
                console.error(error);
                console.log(error.message);
                
            } finally {
                setLoading(false);
            }


        }, 1200);
    };

    return (
        <Box className="w-full min-h-screen flex flex-col lg:flex-row bg-background">

            {/* LEFT EDITORIAL PANEL */}

            <Box className="relative w-full lg:w-[60%] min-h-[480px] lg:min-h-screen overflow-hidden flex flex-col justify-between p-8 md:p-12 lg:p-16 select-none bg-muted">

                {/* Background Image */}

                <Box
                    className="absolute inset-0 w-full h-full bg-cover bg-center scale-105 transition-transform duration-1000"
                    sx={{
                        backgroundImage:
                            "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDA6PYQedHKVvc9AlwjmpFWDmmFDi9FD41G_YXSC5GIYLXO4M7KjZKt0iTGm0yuIj1TR5QDeGfn5diVCYYg-2llsuceJzpDS0aPmndKAinKYHa1BswCOu-VEI_Nhb9VRBCesn71xOPXVcfBfMtjH6MiqSbpJsD2eAr-bmAiFO2kRmneZDvlLHHQPY33Qp6NTKk2qqgPGs2bnFRHuIH4KK06aibI4kJHpDuccS1rxHU')",
                    }}
                />

                {/* Image Overlays */}

                <Box className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/30 to-dark/10" />
                <Box className="absolute inset-0 bg-gradient-to-r from-dark/40 to-transparent" />

                {/* Header */}

                <Box className="relative z-10 flex items-center justify-between w-full">

                    <Box className="flex items-center gap-3">
                        <Typography className="font-display text-headline-sm text-white tracking-widest uppercase">
                            ATELIER
                        </Typography>

                        <Box className="w-1.5 h-1.5 rounded-full bg-secondary" />

                        <Typography className="font-label-sm text-label-sm text-white/70 uppercase tracking-widest">
                            Salon No. 04
                        </Typography>
                    </Box>

                    <Box className="hidden sm:flex items-center gap-6 text-white/70 font-label-sm text-label-sm tracking-widest uppercase">
                        <Typography className="font-inherit text-inherit">
                            Edition MMXXIV
                        </Typography>

                        <Typography className="font-inherit text-inherit">
                            Genève • Paris • Kyoto
                        </Typography>
                    </Box>
                </Box>

                {/* Editorial Content */}

                <Box className="relative z-10 max-w-xl pb-4">

                    <Box className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-lg mb-6 shadow-sm">
                        <Lock className="text-secondary text-sm" />

                        <Typography className="font-label-sm text-label-sm text-white uppercase tracking-widest">
                            Archival Vault & Acquisition Console
                        </Typography>
                    </Box>

                    <Typography
                        component="h1"
                        className="font-display text-display-lg md:text-display-xl text-white leading-tight tracking-tight mb-6"
                    >
                        The art of considered provenance.
                    </Typography>

                    <Typography className="font-body-lg text-body-lg text-white/80 max-w-md leading-relaxed mb-8">
                        Curated editions for the discerning collector. Access your personal
                        vault and archival provenance.
                    </Typography>

                    {/* Statistics */}

                    <Box className="grid grid-cols-3 gap-6 pt-6 bg-white/10 backdrop-blur-sm rounded-xl p-5 max-w-lg shadow-sm">

                        <Box>
                            <Typography className="font-display text-headline-sm text-white">
                                1,240+
                            </Typography>

                            <Typography className="font-label-sm text-label-sm text-white/70 uppercase tracking-wider">
                                Catalogued Objects
                            </Typography>
                        </Box>

                        <Box>
                            <Typography className="font-display text-headline-sm text-white">
                                99.8%
                            </Typography>

                            <Typography className="font-label-sm text-label-sm text-white/70 uppercase tracking-wider">
                                Verified Provenance
                            </Typography>
                        </Box>

                        <Box>
                            <Typography className="font-display text-headline-sm text-white">
                                24/7
                            </Typography>

                            <Typography className="font-label-sm text-label-sm text-white/70 uppercase tracking-wider">
                                Liaison Concierge
                            </Typography>
                        </Box>

                    </Box>
                </Box>
            </Box>

            {/* RIGHT LOGIN PANEL */}

            <Box className="w-full lg:w-[40%] flex flex-col justify-between p-8 sm:p-12 md:p-14 lg:p-16 bg-background z-20">

                {/* Top Navigation */}

                <Box className="flex items-center justify-between w-full pb-8">

                    <Button
                        startIcon={<ArrowBack />}
                        className="!text-muted-foreground hover:!text-foreground !font-label-sm !text-label-sm !uppercase !tracking-wider !normal-case"
                    >
                        Return to Archive
                    </Button>

                    <Box className="flex items-center gap-2">
                        <Box className="w-2 h-2 rounded-full bg-secondary" />

                        <Typography className="font-label-sm text-label-sm text-muted-foreground uppercase tracking-widest">
                            Client Portal
                        </Typography>
                    </Box>
                </Box>

                {/* Form Container */}

                <Box className="w-full max-w-md mx-auto my-auto py-4">

                    {/* Brand & Heading */}

                    <Box className="mb-10 text-left">

                        <Box className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mb-6 shadow-sm">
                            <Typography className="font-display text-headline-md text-foreground font-medium">
                                A
                            </Typography>
                        </Box>

                        <Typography
                            component="h2"
                            className="font-display text-headline-lg text-foreground tracking-tight mb-2"
                        >
                            Sign In to Your Client Salon
                        </Typography>

                        <Typography className="font-body-md text-body-md text-muted-foreground leading-relaxed">
                            Enter your credentials to manage acquisitions and reserve private
                            viewings.
                        </Typography>
                    </Box>

                    {/* Social Login */}

                    <Box className="flex flex-col gap-3 mb-8">

                        <Button
                            fullWidth
                            variant="outlined"
                            startIcon={
                                <svg viewBox="0 0 24 24" className="w-4 h-4">
                                    <path d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z" fill="#EA4335" />
                                    <path d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.8z" fill="#4285F4" />
                                    <path d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15.2s.7 5.5 1.9 7.9l3.7-2.9z" fill="#FBBC05" />
                                    <path d="M12 23.5c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16.5C3.7 20.3 7.5 23.5 12 23.5z" fill="#34A853" />
                                </svg>
                            }
                            className="!h-12 !bg-card !text-foreground !border-border hover:!bg-muted !rounded-lg !font-label-md !text-label-md !tracking-wider !normal-case"
                        >
                            Continue with Google
                        </Button>
                    </Box>

                    {/* Divider */}

                    <Divider className="!my-8 !border-border">
                        <Typography className="bg-background px-4 font-label-sm text-label-sm text-muted-foreground tracking-widest uppercase">
                            — OR EMAIL DIRECT —
                        </Typography>
                    </Divider>

                    {/* Login Form */}

                    <Box
                        component="form"
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-5"
                    >

                        {/* Email */}

                        <Box>
                            <Typography className={`${labelSx} mb-2`}>
                                Client Email Address
                            </Typography>

                            <TextField
                                fullWidth
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="v.albers@patronage.ch"
                                sx={fieldSx}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <AlternateEmail className="text-muted-foreground" />
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        </Box>

                        {/* Password */}

                        <Box>
                            <Typography className={`${labelSx} mb-2`}>
                                Password
                            </Typography>

                            <TextField
                                fullWidth
                                type={showPassword ? "text" : "password"}
                                name="passcode"
                                value={formData.passcode}
                                onChange={handleChange}
                                required
                                placeholder="••••••••••••••••"
                                sx={fieldSx}
                                slotProps={{
                                    input: {
                                        endAdornment: (
                                            <InputAdornment position="end">
                                                <IconButton
                                                    onClick={() => setShowPassword((prev) => !prev)}
                                                    edge="end"
                                                    size="small"
                                                    className="!text-muted-foreground"
                                                    aria-label="Toggle password visibility"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        ),
                                    },
                                }}
                            />
                        </Box>

                        {/* Remember & Forgot Password */}

                        <Box className="flex items-center justify-between pt-1 flex-wrap gap-2">

                            <FormControlLabel
                                control={
                                    <Checkbox
                                        name="remember"
                                        checked={formData.remember}
                                        onChange={handleChange}
                                        size="small"
                                        sx={{
                                            color: "var(--color-muted-foreground)",
                                            "&.Mui-checked": {
                                                color: "var(--color-secondary)",
                                            },
                                        }}
                                    />
                                }
                                label="Remember this terminal"
                                className="!text-muted-foreground !font-body-sm !text-body-sm"
                            />

                            <Button
                                href="#forgot-passcode"
                                className="!text-muted-foreground hover:!text-secondary !font-label-sm !text-label-sm !uppercase !tracking-wider !underline !underline-offset-4 !normal-case"
                            >
                                Forgot Passcode?
                            </Button>
                        </Box>



                        {/* Submit Button */}

                        <Box className="pt-4">
                        {/* ERROR */}
                        {error && (
                            <Alert
                                severity="error"
                                variant="filled"
                                className="animate-shake mb-2"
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

                            <Button
                                fullWidth
                                type="submit"
                                disabled={loading}
                                endIcon={
                                    loading ? null : success ? (
                                        <CheckCircle />
                                    ) : (
                                        <ArrowForward />
                                    )
                                }
                                className={`!h-12 !rounded-lg !font-label-md !text-label-md !uppercase !tracking-widest !shadow-md !normal-case !transition-all ${success
                                    ? "!bg-success/50 !text-white"
                                    : "!bg-muted !text-foreground hover:!bg-secondary"
                                    }`}
                            >
                                {loading ? (
                                    <Box className="flex items-center gap-2">
                                        <CircularProgress size={16} className="!text-current" />
                                        Authenticating Provenance...
                                    </Box>
                                ) : success ? (
                                    "Access Granted"
                                ) : (
                                    "Enter Atelier Salon"
                                )}
                            </Button>
                        </Box>
                    </Box>


                    {/* Registration Link */}

                    <Box className="text-center pt-8">
                        <Typography className="font-body-md text-body-md text-muted-foreground">
                            New to the Atelier?{" "}
                            <Button
                                onClick={()=>navigate(ROUTES.REGISTER)}
                                className="!min-w-0 !p-0 !font-medium !text-foreground hover:!text-secondary !underline !underline-offset-4 !normal-case"
                            >
                                Create a Client Account →
                            </Button>
                        </Typography>
                    </Box>
                </Box>

                {/* Footer */}

                <Box className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-muted-foreground font-label-sm text-label-sm uppercase tracking-widest">

                    <Box className="flex items-center gap-2">
                        <VerifiedUser className="!text-sm !text-secondary" />

                        <Typography className="font-label-sm text-label-sm">
                            Client Data Protected under Swiss Privacy Standards
                        </Typography>
                    </Box>

                    <Box className="flex items-center gap-4">
                        <Button
                            href="#charter"
                            className="!text-muted-foreground hover:!text-foreground !font-label-sm !text-label-sm !normal-case"
                        >
                            Salon Charter
                        </Button>

                        <span>•</span>

                        <Button
                            href="#concierge"
                            className="!text-muted-foreground hover:!text-foreground !font-label-sm !text-label-sm !normal-case"
                        >
                            Direct Liaison
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
