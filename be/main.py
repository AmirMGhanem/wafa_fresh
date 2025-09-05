from fastapi import FastAPI
import uvicorn
from endpoints.user import router



app = FastAPI()

app.include_router(router, prefix="/user", tags=["user"])


if __name__ == "__main__":

    uvicorn.run(app, host="0.0.0.0", port=8000)
