import { Tooltip, TooltipContent, TooltipTrigger } from "./tooltip"

export default ({ className, tooltip }: { className: string, tooltip: string }) => {
    return (
        <Tooltip>
            <TooltipTrigger>
                <svg className={className} viewBox="0 0 120 72" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M33.9698 65.97L109.19 14.23" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M40.7499 71.5401L119 17.6501" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M19.4498 58.3001L99.0898 4.30005" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M12.7499 53.2702L81.5199 6.17017" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M-0.370117 41.5501L61.9499 0.0800781" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M94.8698 37.9301L37.9498 1.39014" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M88.3899 44.88L30.3799 8.03003" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M118.27 26.61L79.6399 1.95996" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M73.8099 55.07L15.7899 18.22" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M61.3298 63.1601L3.31982 26.3" stroke="#A50A16" stroke-width="0.25" stroke-miterlimit="10"/>
                    <path d="M49.1199 55.6101V65.8301L84.4499 41.45L84.3699 31.3L49.1199 55.6101Z" fill="#616160"/>
                    <path d="M12.6299 32.5601L12.9399 43.2801L49.1699 65.7801L49.4299 55.6101L12.5099 32.5901" fill="#898988"/>
                    <path d="M71.3999 22.8501L47.8899 38.6201L25.0799 24.0901L12.5099 32.5901L49.4299 55.6101L84.5699 31.3001L71.3999 22.8501Z" fill="#A50A16"/>
                    <path d="M64.0499 18.0402L49.1199 8.69019L40.2799 14.3702L55.5399 23.7602L64.0499 18.0402Z" fill="#A50A16"/>
                    <path d="M92.0599 36.1601L79.0199 27.5501L78.6499 18.0601L91.8899 26.1601L92.0599 36.1601Z" fill="#898988"/>
                    <path d="M91.9099 25.1701V36.2201L92.0599 36.1601L103.83 28.1301L103.89 18.0601L91.9099 25.1701Z" fill="#616160"/>
                    <path d="M78.5499 17.92L91.7399 26.4L104.18 17.65L91.2099 9.27002L78.5499 17.92Z" fill="#A50A16"/>
                </svg>
            </TooltipTrigger>
            <TooltipContent>{tooltip}</TooltipContent>
        </Tooltip>
    )
}