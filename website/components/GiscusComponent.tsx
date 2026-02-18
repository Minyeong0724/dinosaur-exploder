'use client'; 

import Giscus from '@giscus/react';

export default function GiscusComponent() {
    return (
    //     <Giscus
    //     id="comments"
    //     repo="Minyeong0724/dinosaur-exploder"
    //     repoId="R_kgDORObWWA"
    //     category="Q&A"
    //     categoryId="DIC_kwDORObWWM4C2Rck"
    //     mapping="pathname"
    //     term="Welcome to @giscus/react component!"
    //     reactionsEnabled="0"
    //     emitMetadata="0"
    //     inputPosition="top"
    //     theme="preferred_color_scheme"
    //     lang="en"
    //     loading="lazy"
    // />

    <Giscus
        id="comments"
        repo="jvondermarck/dinosaur-exploder"
        repoId="R_kgDOG5cCmg"
        category="Reviews"
        categoryId="DIC_kwDOG5cCms4C1MYy"
        mapping="pathname"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme="preferred_color_scheme"
        lang="en"
        loading="lazy"
    />
    )

    
}