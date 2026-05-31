import { useEffect, useRef } from "react";
import * as d3 from "d3";

export default function PieChart({ data, width = 260, height = 260 }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const radius = Math.min(width, height) / 2 - 10;
    const g = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2}, ${height / 2})`);

    const color = d3.scaleOrdinal()
      .domain(data.map((d) => d.label))
      .range(data.map((d) => d.color));

    const pie = d3.pie().sort(null).value((d) => d.value);
    const arc = d3.arc().innerRadius(radius * 0.5).outerRadius(radius);
    const arcHover = d3.arc().innerRadius(radius * 0.5).outerRadius(radius + 8);

    const arcs = g.selectAll(".arc")
      .data(pie(data))
      .enter()
      .append("g")
      .attr("class", "arc");

    arcs.append("path")
      .attr("d", arc)
      .attr("fill", (d) => color(d.data.label))
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .style("cursor", "pointer")
      .on("mouseover", function (event, d) {
        d3.select(this).transition().duration(150).attr("d", arcHover);
      })
      .on("mouseout", function (event, d) {
        d3.select(this).transition().duration(150).attr("d", arc);
      })
      .transition()
      .duration(600)
      .attrTween("d", function (d) {
        const interpolate = d3.interpolate({ startAngle: 0, endAngle: 0 }, d);
        return (t) => arc(interpolate(t));
      });

    // Percentage labels inside slices
    arcs.append("text")
      .attr("transform", (d) => `translate(${arc.centroid(d)})`)
      .attr("text-anchor", "middle")
      .attr("dominant-baseline", "central")
      .style("fill", "#fff")
      .style("font-size", "13px")
      .style("font-weight", "bold")
      .style("pointer-events", "none")
      .text((d) => d.data.value > 0 ? `${d.data.value}%` : "");

    // Center text
    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "-0.3em")
      .style("font-size", "13px")
      .style("fill", "#374151")
      .text("Score");

    g.append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "1.1em")
      .style("font-size", "20px")
      .style("font-weight", "bold")
      .style("fill", "#111827")
      .text(`${data.find(d => d.label === "Correct")?.value ?? 0}%`);

  }, [data, width, height]);

  return <svg ref={svgRef} />;
}
