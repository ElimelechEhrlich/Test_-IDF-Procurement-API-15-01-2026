import { Injectable } from '@nestjs/common';
import * as fs from "fs"

@Injectable()
export class DbService {
    async readDataFromFile(file: string) {
    const p = new Promise(() => {
        fs.readFile(file, "utf-8" , (err, data) => {
            if (err) console.log({message: `Error reading file: ${err}`})
            console.log(data)
        })
        return p
    })
}

    async getData(file:string) {
        const dataP: any = await this.readDataFromFile(file)
        const data: any = JSON.parse(dataP)
        return data
    }


    async writeData(file: string, data: any) {
        fs.writeFile(file, (data) , (err) => {if (err) {console.log(err)}})
    }
}

