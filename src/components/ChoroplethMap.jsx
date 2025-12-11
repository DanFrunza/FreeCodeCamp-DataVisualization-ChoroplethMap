import {useRef, useEffect} from 'react';
import * as d3 from 'd3';
import { feature } from "topojson-client";
import './ChoroplethMap.css';

const ChoroplethMap = () => {
    const ref = useRef();

    useEffect(() => {
        const fetchData = async () => {
            // Fetch education data
            const data = await fetch("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json");
            const education = await data.json();

            // Fetch geographical data
            const geoData = await fetch("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json");
            const geoDataJSON = await geoData.json();
            const counties = feature(geoDataJSON, geoDataJSON.objects.counties).features;
            const states = feature(geoDataJSON, geoDataJSON.objects.states).features;
            
            // Set dimensions
            const w = 1200;
            const h = 800;
            const padding = 60;

            // Create SVG
            const svg = d3.select(ref.current)
                .attr("width", w)
                .attr("height", h);

            // Create color scale
            const colorScale = d3.scaleQuantize()
                .domain([d3.min(education, d => d.bachelorsOrHigher), d3.max(education, d => d.bachelorsOrHigher)])
                .range(d3.schemeGreens[9]);

            // Create map paths
            const path = d3.geoPath();

            // Draw counties
            svg.selectAll("path")
                .data(counties)
                .enter()
                .append("path")
                .attr("d", path)
                .attr("class", "county")
                .attr("fill", d => {
                    const eduData = education.find(e => e.fips === d.id);
                    return eduData ? colorScale(eduData.bachelorsOrHigher) : "#ccc";
                })
                .attr("data-fips", d => d.id)
                .attr("data-education", d => {
                    const eduData = education.find(e => e.fips === d.id);
                    return eduData ? eduData.bachelorsOrHigher : 0;
                })
                .append("title")
                .text(d => {
                    const eduData = education.find(e => e.fips === d.id);
                    return eduData ? `${eduData.area_name}, ${eduData.state}: ${eduData.bachelorsOrHigher}%` : "No data";
                });
            
            // Draw state borders
            svg.append("g")
                .selectAll("path")
                .data(states)
                .enter()
                .append("path")
                .attr("d", path)
                .attr("class", "state")
                .attr("fill", "none")
                .attr("stroke", "#000")
                .attr("stroke-width", 1);

            
            //tooltip
            const tooltip = d3.select("#tooltip");

            svg.selectAll(".county")
                .on("mouseover", (event, d) => {
                    const eduData = education.find(e => e.fips === d.id);
                    tooltip
                        .style("opacity", 1);
                    tooltip.html(eduData ? `${eduData.area_name}, ${eduData.state} || ${eduData.bachelorsOrHigher}%` : "No data")
                        .style("left", (event.pageX + 10) + "px")
                        .style("top", (event.pageY - 28) + "px")
                        .attr("data-education", eduData ? eduData.bachelorsOrHigher : 0);
                })
                .on("mouseout", () => {
                    tooltip.style("opacity", 0);
                });
            
            // Create legend

            // Create legend group
            const minEdu = d3.min(education, d => d.bachelorsOrHigher);
            const maxEdu = d3.max(education, d => d.bachelorsOrHigher);
            const numColors = d3.schemeGreens[9].length;
            const step = (maxEdu - minEdu) / numColors;
            const thresholds = d3.range(minEdu + step, maxEdu, step);

            const legendColorsScale = d3.scaleThreshold()
                .domain(thresholds)
                .range(d3.schemeGreens[9]);

            // Dimensions for legend
            const legendWidth = 400;
            const legendHeight = 40;
            const legendRectWidth = legendWidth / legendColorsScale.range().length;
            
            // Append legend group
            const legend = svg.append("g")
                .attr("id", "legend")
                .attr("transform", `translate(${w / 2 - legendWidth / 2}, ${ h - padding - legendHeight - 30})`);

            const legendValues = [minEdu, ...thresholds, maxEdu];

            legend.selectAll("rect")
                .data(legendValues.slice(0, -1)) 
                .enter()
                .append("rect")
                .attr("x", (d, i) => i * legendRectWidth) 
                .attr("y", 0)
                .attr("width", legendRectWidth)
                .attr("height", legendHeight)
                .attr("fill", (d, i) => legendColorsScale(d + 0.1))
                .style("color", "white");

            // Legend axis scale
            const legendScale = d3.scaleLinear()
                .domain([minEdu, maxEdu])
                .range([0, legendWidth]);

            // Legend axis
            const legendAxis = d3.axisBottom(legendScale)
                .tickValues(legendValues)
                .tickFormat(d3.format(".1f"));

            legend.append("g")
                .attr("transform", `translate(0, ${legendHeight + 10})`)
                .call(legendAxis);

        };
        fetchData();
    }, []);

    return (
        <div id="container">
            <h1 id="title">Choropleth Map</h1>
            <h2 id="description">County-level educational attainment in the United States</h2>
            <svg ref={ref}></svg>
            <div id="tooltip"></div>
        </div>
    );

};

export default ChoroplethMap;