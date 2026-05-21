import { Pie } from "react-chartjs-2";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function Analytics() {

  const data = {

    labels: [
      "Todo",
      "In Progress",
      "Done",
    ],

    datasets: [
      {
        data: [5, 3, 7],
      },
    ],

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>📊 Analytics</h1>

      <div
        style={{
          width: "400px",
          margin: "auto",
        }}
      >

        <Pie data={data} />

      </div>

    </div>

  );

}

export default Analytics;