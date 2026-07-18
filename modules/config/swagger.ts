import swaggerJsdoc from "swagger-jsdoc"


const options = {

    definition:{
        openapi:"3.0.0",

        info:{
            title:"Expense Tracker API",
            version:"1.0.0",
            description:"Personal finance management API"
        },

        servers:[
            {
                url:"http://localhost:3000"
            }
        ],

        components:{
            securitySchemes:{
                bearerAuth:{
                    type:"http",
                    scheme:"bearer",
                    bearerFormat:"JWT"
                }
            }
        }

    },


    apis:[
        "./modules/**/*.ts"
    ]

}


export const swaggerSpec = swaggerJsdoc(options)