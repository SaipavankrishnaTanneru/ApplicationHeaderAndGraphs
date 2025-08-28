import React from "react";
import PropTypes from "prop-types";
import AccordionWidget from "../../../Widgets/Accordion/Accordion";
import GraphWidget from "../../../Widgets/GraphWidget/BarGraph";
import MetricCards from "../AnalyticsComponent/MetricCards";

// Default icons
import campusIconDefault from "../../../assets/Paper.svg";
import dgmIconDefault from "../../../assets/Paper.svg";
import zoneIconDefault from "../../../assets/Paper.svg";

// Unified CSS
import styles from "./AnalyticsGraph.module.css";

// Data presets
const PRESETS = {
  campus: {
    title: "Campus Graph",
    icon: campusIconDefault,
    data: [
      { year: "2017-2018", Issued: 150, Sold: 250 },
      { year: "2019-2020", Issued: 120, Sold: 170 },
      { year: "2021-2022", Issued: 180, Sold: 190 },
      { year: "2023-2024", Issued: 190, Sold: 250 },
    ],
    bars: [
      {
        dataKey: "Issued",
        gradientType: "linear",
        gradient: [
          { offset: "0%", color: "#F31616" },
          { offset: "100%", color: "#8D0D6F" },
        ],
        legendColor: "#F31616",
        label: "Issued",
      },
      {
        dataKey: "Sold",
        gradientType: "radial",
        gradient: [
          { offset: "0%", color: "#45D92E" },
          { offset: "100%", color: "#07968F" },
        ],
        legendColor: "#45D92E",
        label: "Sold",
      },
    ],
  },
  dgm: {
    title: "DGM Graph",
    icon: dgmIconDefault,
    data: [
      { year: "2017-2018", Issued: 140, Sold: 220 },
      { year: "2019-2020", Issued: 200, Sold: 210 },
      { year: "2021-2022", Issued: 160, Sold: 180 },
      { year: "2023-2024", Issued: 180, Sold: 210 },
    ],
    bars: [
      {
        dataKey: "Issued",
        gradientType: "linear",
        gradient: [
          { offset: "0%", color: "#F31616" },
          { offset: "100%", color: "#8D0D6F" },
        ],
        legendColor: "#F31616",
        label: "Issued",
      },
      {
        dataKey: "Sold",
        gradientType: "radial",
        gradient: [
          { offset: "0%", color: "#45D92E" },
          { offset: "100%", color: "#07968F" },
        ],
        legendColor: "#45D92E",
        label: "Sold",
      },
    ],
  },
  zone: {
    title: "Zone Wise Graph",
    icon: zoneIconDefault,
    data: [
      { year: "2017-2018", Issued: 3500, Sold: 5000 },
      { year: "2019-2020", Issued: 3000, Sold: 4000 },
      { year: "2021-2022", Issued: 3200, Sold: 3600 },
      { year: "2023-2024", Issued: 3285, Sold: 3600 },
    ],
    bars: [
      {
        dataKey: "Issued",
        gradientType: "linear",
        gradient: [
          { offset: "0%", color: "#F31616" },
          { offset: "100%", color: "#8D0D6F" },
        ],
        legendColor: "#F31616",
        label: "Issued",
      },
      {
        dataKey: "Sold",
        gradientType: "radial",
        gradient: [
          { offset: "0%", color: "#45D92E" },
          { offset: "100%", color: "#07968F" },
        ],
        legendColor: "#45D92E",
        label: "Sold",
      },
    ],
  },
};

const AnalyticsGraph = ({ variant = "zone", showMetricsWhenCollapsed = true }) => {
  const preset = PRESETS[variant] || PRESETS.zone;

  return (
    <div className={styles.analytics_wrapper}>
      <AccordionWidget
        id={`${variant}-graph`}
        header={(expanded) => (
          <div className={styles.analytics_header_wrapper}>
            <div className={styles.analytics_header_left}>
              <img
                src={preset.icon}
                alt={`${preset.title} Icon`}
                className={styles.analytics_header_icon}
              />
              <span className={styles.analytics_header_title}>
                {preset.title}
              </span>
            </div>

            {showMetricsWhenCollapsed && !expanded && (
              <div className={styles.analytics_header_right}>
                <MetricCards />
              </div>
            )}
          </div>
        )}
      >
        <GraphWidget data={preset.data} bars={preset.bars} />
      </AccordionWidget>
    </div>
  );
};

AnalyticsGraph.propTypes = {
  variant: PropTypes.oneOf(["campus", "dgm", "zone"]),
  showMetricsWhenCollapsed: PropTypes.bool,
};

export default AnalyticsGraph;
