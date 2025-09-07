import axios from "axios";

export default function PredictionAPI() {
    this.getPrediction = (data) => {
        var url = `https://c2d3bf12565d.ngrok-free.app/model1`;
        return axios.post(url, data).then((response) => response.data);
    };
}
