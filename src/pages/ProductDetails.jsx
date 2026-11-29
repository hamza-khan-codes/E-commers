
import { useState } from "react";

import {
    Box,
    Button,
    Chip,
    Divider,
    Typography,
} from "@mui/material";

import {
    ArrowBack,
    ArrowForward,
    LocalShippingOutlined,
    ShoppingBagOutlined,
} from "@mui/icons-material";

import { NOTFOUND, PRODUCTS } from "../data/products";
import { useParams } from "react-router";

export default function ProductDetails() {
    const { productId } = useParams()
    const PRODUCT = PRODUCTS.find((p) => (p.id == productId))
    const product = PRODUCT || NOTFOUND
    const [showHover, setShowHover] = useState(false);

    if (!product) {
        return (
            <Box className="flex min-h-screen items-center justify-center bg-background text-foreground">
                Product not found.
            </Box>
        );
    }

    return (
        <Box className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8 lg:px-14">

            {/* Header */}
            <Box className="mx-auto flex max-w-7xl items-center justify-between border-b border-border pb-5">
                <Typography className="!font-display !text-2xl !font-bold tracking-widest">
                    ATELIER<span className="text-secondary">.</span>
                </Typography>

                <Typography className="hidden text-xs tracking-[0.3em] text-muted-foreground sm:block">
                    THE ART OF MODERN TAILORING
                </Typography>

                <Button
                    startIcon={<ArrowBack />}
                    className="!text-xs !text-foreground"
                >
                    Back
                </Button>
            </Box>

            {/* Breadcrumb */}
            <Box className="mx-auto max-w-7xl py-7">
                <Typography className="!text-xs tracking-widest text-muted-foreground">
                    COLLECTION / {product.category.toUpperCase()} / {product.reference}
                </Typography>
            </Box>

            {/* Product Section */}
            <Box className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">

                {/* Product Image */}
                <Box className="relative">

                    <Box
                        onMouseEnter={() => setShowHover(true)}
                        onMouseLeave={() => setShowHover(false)}
                        className="group relative overflow-hidden bg-card"
                    >
                        <img
                            src={
                                showHover && product.hoverImage
                                    ? product.hoverImage
                                    : product.image
                            }
                            alt={product.name}
                            className="aspect-[4/5] w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                        />

                        <Box className="absolute left-5 top-5">
                            <Chip
                                label="EXCLUSIVE EDITION"
                                className="!rounded-none !bg-background/80 !text-[10px] !font-semibold !tracking-widest !text-foreground backdrop-blur-md"
                            />
                        </Box>

                        <Box className="absolute bottom-5 right-5">
                            <Typography className="!text-[10px] tracking-widest text-white/80">
                                01 / 02
                            </Typography>
                        </Box>
                    </Box>

                    {/* Image Labels */}
                    <Box className="mt-4 flex items-center justify-between">
                        <Typography className="!text-[10px] tracking-[0.2em] text-muted-foreground">
                            STUDIO PHOTOGRAPHY
                        </Typography>

                        <Typography className="!text-[10px] tracking-[0.2em] text-muted-foreground">
                            {product.brand}
                        </Typography>
                    </Box>
                </Box>

                {/* Product Information */}
                <Box className="flex flex-col justify-center py-3">

                    <Typography className="!mb-4 !text-xs !font-semibold tracking-[0.3em] text-secondary">
                        {product.brand} — {product.category}
                    </Typography>

                    <Typography className="!font-display !text-4xl !leading-tight !font-medium sm:!text-5xl">
                        {product.name}
                    </Typography>

                    <Typography className="!mt-4 !text-xs tracking-widest text-muted-foreground">
                        REFERENCE: {product.reference}
                    </Typography>

                    {/* Price */}
                    <Box className="my-7 flex items-center justify-between">
                        <Typography className="!text-2xl !font-semibold">
                            {product.currency} {product.price.toLocaleString()}
                        </Typography>

                        <Chip
                            label={product.status}
                            className="!rounded-none !border !border-secondary/40 !bg-accent !text-xs !text-accent-foreground"
                        />
                    </Box>

                    <Divider className="!border-border" />

                    {/* Edition */}
                    <Box className="py-6">
                        <Typography className="!mb-2 !text-[10px] tracking-[0.25em] text-muted-foreground">
                            COLLECTION
                        </Typography>

                        <Typography className="!font-display !text-xl">
                            {product.edition}
                        </Typography>
                    </Box>

                    <Divider className="!border-border" />

                    {/* Badges */}
                    <Box className="py-6">
                        <Typography className="!mb-3 !text-[10px] tracking-[0.25em] text-muted-foreground">
                            PRODUCT HIGHLIGHTS
                        </Typography>

                        <Box className="flex flex-wrap gap-2">
                            {product.badge.map((item) => (
                                <Chip
                                    key={item}
                                    label={item}
                                    variant="outlined"
                                    className="!rounded-none !border-border !text-xs !text-foreground"
                                />
                            ))}
                        </Box>
                    </Box>

                    <Divider className="!border-border" />

                    {/* Product Options */}
                    <Box className="grid grid-cols-2 gap-4 py-6">

                        <Box className="bg-card p-4">
                            <Typography className="!mb-2 !text-[10px] tracking-widest text-muted-foreground">
                                COLOR
                            </Typography>

                            <Typography className="!font-medium">
                                {product.color}
                            </Typography>
                        </Box>

                        <Box className="bg-card p-4">
                            <Typography className="!mb-2 !text-[10px] tracking-widest text-muted-foreground">
                                SIZE
                            </Typography>

                            <Typography className="!font-medium">
                                {product.size}
                            </Typography>
                        </Box>

                    </Box>

                    {/* Quantity */}
                    <Box className="mb-6 flex items-center justify-between">
                        <Typography className="!text-xs tracking-widest text-muted-foreground">
                            QUANTITY
                        </Typography>

                        <Typography className="!font-semibold">
                            {product.quantity}
                        </Typography>
                    </Box>

                    {/* Actions */}
                    <Box className="flex flex-col gap-3 sm:flex-row">

                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<ShoppingBagOutlined />}
                            className="!rounded-none !bg-secondary !py-4 !text-xs !font-bold !tracking-[0.2em] !text-white hover:!bg-[#A94727]"
                        >
                            {product.action}
                        </Button>

                        <Button
                            fullWidth
                            variant="outlined"
                            endIcon={<ArrowForward />}
                            className="!rounded-none !border-border !py-4 !text-xs !font-bold !tracking-[0.2em] !text-foreground hover:!border-secondary hover:!bg-accent"
                        >
                            {product.secondaryAction}
                        </Button>

                    </Box>

                    {/* Shipping */}
                    <Box className="mt-6 flex items-center gap-3 border border-border p-4">
                        <LocalShippingOutlined className="!text-secondary" />

                        <Box>
                            <Typography className="!text-xs !font-semibold">
                                {product.shipping}
                            </Typography>

                            <Typography className="!mt-1 !text-[10px] tracking-wider text-muted-foreground">
                                PREMIUM DELIVERY SERVICE
                            </Typography>
                        </Box>
                    </Box>

                </Box>
            </Box>

            {/* Description */}
            <Box className="mx-auto mt-20 max-w-7xl border-t border-border py-12">
                <Typography className="!mb-5 !text-[10px] tracking-[0.3em] text-secondary">
                    THE STORY BEHIND THE PIECE
                </Typography>

                <Typography className="!max-w-3xl !font-display !text-2xl !leading-relaxed text-foreground sm:!text-3xl">
                    {product.description}
                </Typography>
            </Box>

            {/* Footer */}
            <Box className="mx-auto flex max-w-7xl flex-col justify-between gap-3 border-t border-border pt-6 sm:flex-row">
                <Typography className="!text-[10px] tracking-widest text-muted-foreground">
                    © 2026 {product.brand}. ALL RIGHTS RESERVED.
                </Typography>

                <Typography className="!text-[10px] tracking-widest text-muted-foreground">
                    CRAFTED WITH INTENTION.
                </Typography>
            </Box>

        </Box>
    );
}
