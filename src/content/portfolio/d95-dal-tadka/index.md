---
title: "D95 – Dal Tadka"
date: "2023-09-02"
description: "Found this today; had written it 8 years ago. CREATE TABLE DAAL_TADKA AS SELECT DAAL AS LENTILS, TOMATO, GREEN_CHILLI,…"
category: "data-science"
tags: []
source: "https://iamalivee.wordpress.com/2023/09/02/d95-dal-tadka/"
thumbnail: "./thumbnail.webp"
---

<div class="wp-article">
<p>Found this today; had written it 8 years ago. </p>
<pre><code>CREATE TABLE DAAL_TADKA AS&#10; &#10;           SELECT DAAL AS LENTILS, TOMATO, GREEN_CHILLI, TURMERIC, CHILLI_POWDER, DISTINCT(ONION), SALT&#10; &#10;                FROM RAW_INGREDIENTS&#10; &#10;                     FULL OUTER JOIN TADKA_PREPARED&#10;               &#10;                ON RAW_INGREDIENTS.COOOKED_WELL = TADKA_PREPARED.COOOKED_WELL&#10; &#10;WHERE LENTILS      = "2 CUPS"           AND&#10;     TOMATO        =  3                 AND&#10;     GREEN_CHILLI  =  2                 AND&#10;     TURMERIC      = "1 SPOON"          AND&#10;     CHILLI_POWDER = "1 SPOON"          AND&#10;     SALT          = "(&amp;SUBJECTIVE.)"   AND&#10;     MUSTARD_SEED  = "HANDFUL"                        AND&#10;            CUMIN         = "HANDFUL"                        AND&#10;            RED_CHILLI    = 3                  AND&#10;            CURRY_LEAVES  = "HANDFUL"&#10;           &#10;GROUP BY MEDIUM_FLAME;&#10;&#10;/* Hopefully I did justice to SQL and to Dal Tadka! This was my first attempt at the latter. */</code></pre>
<figure><img alt="" decoding="async" loading="lazy" src="/archive/b294ff2c4ca1e4b974.webp"/></figure>&#10; </div>
