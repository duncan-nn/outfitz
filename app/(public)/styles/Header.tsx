"use client"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
// import { ShowMore } from '@/components/ShowMore'
import CollectionHeader from "./CollectionHeader";
// import { useState } from "react";

interface HeaderProps {
  collectionTitle : string;
  collectionImage : string;
  collectionDescription : string;
}

export default function Header({collectionTitle, collectionImage,  collectionDescription}: HeaderProps) {
    // const [title, setTitle] = useState("Explore our latest collections")
    // const [image, setImage] = useState("/images/collections/collection-1.jpg")
    // const [description, setDescription] = useState("Defaul deesc. Born on the pitch, the Samba is a timeless icon of street style. This silhouette stays true to its legacy with a tasteful, low-profile, soft leather upper, suede overlays and gum sole, making it a staple in everyone's closet - on and off the pitch. Born on the pitch, the Samba is a timeless icon of street style. This silhouette stays true to its legacy with a tasteful, low-profile, soft leather upper, suede overlays and gum sole, making it a staple in everyone's closet - on and off the pitch.")

    let collectionName = "";

    if (collectionTitle !== "") {
        collectionName = collectionTitle;
    }
    const title =
        collectionTitle || "Explore our latest collections";

    const image =
        collectionImage || "/images/collections/collection-1.jpg";

    const description =
        collectionDescription ||
        "Every OUTFITZ collection is carefully curated to help ambitious men dress with confidence. Explore complete looks crafted for work, travel, celebrations, and everyday life—all designed to make style effortless";
    return (
        <div className=" max-w-7xl">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<a href="/" />}>Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink render={<a href="/styles" />}>
                            Styles
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage className='capitalize'>{collectionTitle ? collectionName : "All Styles"}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className='mt-6'>
                <CollectionHeader
                    title={title}
                    image={image}
                    description={description}
                />
            </div>
        </div>
    )
}