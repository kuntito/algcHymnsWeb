import { envConfig } from "../config/envConfig";
import { DeleteHymnResponse } from "./deleteHymn.types";
import { GetHymnsResponse } from "./getHymns.types";
import { AddHymnRequest, AddHymnResponse } from "./saveHymn.types";
import { UpdateHymnResponse } from "./updateHymn.types";

const BASE_URL = envConfig.VITE_ALGC_API_BASE_URL;

const writeHeaders = {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
    'x-api-key': envConfig.VITE_ALGC_API_KEY,
};

const algcApiClient = {
    getHymns: async (

    ): Promise<GetHymnsResponse> => {
        const url = `${BASE_URL}/api/algc/allHymns`;
        const res = await fetch (
            url,
            {
                headers: { 'ngrok-skip-browser-warning': 'true' }
            }
        );

        return res.json();
    },
    addHymn: async (
        reqBody: AddHymnRequest
    ): Promise<AddHymnResponse> => {
        const url = `${BASE_URL}/api/algc/hymn`;
        const res = await fetch(
            url,
            {
                method: "POST",
                headers: writeHeaders,
                body: JSON.stringify(reqBody),
            }
        );

        return res.json();
    },
    deleteHymn: async (
        hymnId: number
    ): Promise<DeleteHymnResponse> => {
        const url = `${BASE_URL}/api/algc/hymn/${hymnId}`;
        const res = await fetch(
            url,
            {
                method: "DELETE",
                headers: writeHeaders,
            }
        );

        return res.json();
    },
    updateHymn: async (
        hymnId: number,
        reqBody: AddHymnRequest,
    ): Promise<UpdateHymnResponse> => {
        const url = `${BASE_URL}/api/algc/hymn/${hymnId}`;
        const res = await fetch(
            url,
            {
                method: "PUT",
                headers: writeHeaders,
                body: JSON.stringify(reqBody),
            }
        );

        return res.json();
    }
}

export default algcApiClient;