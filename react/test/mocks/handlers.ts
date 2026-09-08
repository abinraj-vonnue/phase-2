import { http, HttpResponse } from "msw";
export const handlers = [
    http.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/auth/login`,
        async () => {
            return HttpResponse.json({
                data: {
                    token: "test-token",
                },
            });
        }
    ),
    http.get(`${import.meta.env.VITE_BACKEND_URL}/api/auth/me`, async () => {
        return HttpResponse.json({
            data: {
                name: "",
            },
        });
    }),
];
