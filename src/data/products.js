import { Architecture, CloudCircleTwoTone, DryCleaning, ElectricBolt, LocalShipping, SpaOutlined } from "@mui/icons-material";
import { BiSolidAlbum } from "react-icons/bi";
import { CiShirt } from "react-icons/ci";
import { FaMountain } from "react-icons/fa";
import { GiClothes } from "react-icons/gi";

const PRODUCTS = [
    {
        id: "PROD-101",
        name: "N°12 Oblique Wool Trench",
        brand: "ATELIER",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    {
        id: 2,
        name: "Monolithic Travertine Incense Burner",
        price: 190,
        category: "Ceramics",
        brand: "ATELIER",
        edition: "Ceramics & Stone • Hand-Hewn",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    {
        id: 3,
        name: "Brushed Stainless Solitude Pitcher",
        price: 220,
        category: "Fine Objects",
        brand: "ATELIER",
        edition: "Ceramics & Stone • Hand-Hewn",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    {
        id: 4,
        name: "Koto Raw Silk Lounge Trousers",
        price: 460,
        category: "Outerwear",
        brand: "ATELIER",
        edition: "Ceramics & Stone • Hand-Hewn",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    {
        id: 5,
        name: "Forma Deconstructed Loafer",
        price: 580,
        category: "Footwear",
        brand: "ATELIER",
        edition: "Ceramics & Stone • Hand-Hewn",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    {
        id: 6,
        name: "Sculpted Alabaster Table Sconce",
        price: 710,
        category: "Fine Objects",
        brand: "ATELIER",
        edition: "Ceramics & Stone • Hand-Hewn",
        reference: "883-AT",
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
        color: "Smoked Basalt",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "Ships Within 24h",
        description:
            "Crafted over fourteen months of studio draping in Paris. An architectural silhouette combining Italian Merino wool with contemporary tailoring.",

    },
    

];

const NOTFOUND = [
    {
        id: "not found",
        name: "not found",
        price: 710,
        category: "not found",
        brand: "ATELIER",
        edition: "not found",
        reference: "not found",
        status: "not found",
        badge: ["not found", "not found"],
        image:
            "https://www.websitesthatsell.com.au/wp-content/uploads/2025/07/wts-404-img.png",
        hoverImage:
            "https://www.websitesthatsell.com.au/wp-content/uploads/2025/07/wts-404-img.png",
        aspect: "aspect-[4/5]",
        span: "md:col-span-6",
        action: "Acquire",
        secondaryAction: "not found",
        color: "not found",
        size: "XL",
        quantity: 1,
        currency: "USD",
        shipping: "not found",
        description:"not found",

    },
]

export {PRODUCTS,NOTFOUND}