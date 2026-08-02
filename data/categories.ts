import { PrimaryCategory, SubCategory } from "@/types/product";


export const categories: PrimaryCategory[] = [
    {
        id: "cat01",
        slug: "clothing",
        name: "clothing"
    },
    {
        id: "cat02",
        slug: "footwears",
        name: "footwears"
    },
    {
        id: "cat03",
        slug: "accessories",
        name: "accessories"
    },
]

export const subCategories: SubCategory[] = [
    {
        id: "sub-cat01",
        primaryCategoryId: "cat01",
        slug: "shirts-and-tops",
        name: "shirts and tops"
    },
    {
        id: "sub-cat02",
        primaryCategoryId: "cat01",
        slug: "shorts",
        name: "shorts"
    },
    {
        id: "sub-cat03",
        primaryCategoryId: "cat01",
        slug: "pants",
        name: "pants"
    },
    {
        id: "sub-cat04",
        primaryCategoryId: "cat01",
        slug: "jackets-and-coats",
        name: "jackets and coats"
    },
    {
        id: "sub-cat05",
        primaryCategoryId: "cat01",
        slug: "tracksuits",
        name: "tracksuits"
    },
    {
        id: "sub-cat06",
        primaryCategoryId: "cat01",
        slug: "hoodies-and-sweatshirts",
        name: "hoodies and sweatshirts"
    },
    {
        id: "sub-cat07",
        primaryCategoryId: "cat02",
        slug: "sneakers",
        name: "sneakers"
    },
    {
        id: "sub-cat08",
        primaryCategoryId: "cat02",
        slug: "slides",
        name: "slides"
    },
    {
        id: "sub-cat09",
        primaryCategoryId: "cat02",
        slug: "sandals",
        name: "sandals"
    },
    {
        id: "sub-cat10",
        primaryCategoryId: "cat02",
        slug: "loafers",
        name: "loafers"
    },
    {
        id: "sub-cat11",
        primaryCategoryId: "cat03",
        slug: "bags",
        name: "bags"
    },
    {
        id: "sub-cat12",
        primaryCategoryId: "cat03",
        slug: "sunglasses",
        name: "sunglasses"
    },
    {
        id: "sub-cat13",
        primaryCategoryId: "cat03",
        slug: "hats",
        name: "hats"
    },
    {
        id: "sub-cat14",
        primaryCategoryId: "cat03",
        slug: "socks",
        name: "socks"
    },

]