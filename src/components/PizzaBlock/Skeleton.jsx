import React from "react"
import ContentLoader from "react-content-loader"

const Skeleton = (props) => (
    <ContentLoader
        className="pizza-block"
        speed={2}
        width={280}
        height={500}
        viewBox="0 0 280 500"
        backgroundColor="#f3f3f3"
        foregroundColor="#ecebeb"
        {...props}
    >
        <rect x="7" y="281" rx="10" ry="10" width="246" height="22" />
        <circle cx="125" cy="125" r="125" />
        <rect x="7" y="325" rx="7" ry="7" width="251" height="108" />
        <rect x="6" y="446" rx="6" ry="6" width="100" height="28" />
        <rect x="142" y="448" rx="25" ry="25" width="100" height="42" />
    </ContentLoader>
)

export default Skeleton