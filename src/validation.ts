import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  .post("/login",
    ({ body }) => {
      return {
        message: "Success",
        data: body
      }
    },
    {
      body: t.Object({
        email: t.String({ format: "email" }),
        password: t.String({minLength:8})
      })
    }
  )

  .onError(({code,set})=>{
    if(code=="VALIDATION"){
      set.status=400;
      return{
        success: false,
        error: "Validation Error"
      };
    }
  })
  
  .listen(3000);


console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);

