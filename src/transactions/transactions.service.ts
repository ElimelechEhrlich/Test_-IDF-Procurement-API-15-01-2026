import { Injectable } from '@nestjs/common';
import { DbService } from 'src/db/db.service';

export type Item = {
    id: number,
    name: string,
    type: string,
    quantity: number,
    pricePerUnit: number,
    hasImage: boolean
}

export type Purchase = {
    id: number,
    name: string,
    type: string,
    quantity: number,
    pricePerUnit: number
}

export type Items = Item[]
export type Purchases = Purchase[]

@Injectable()
export class TransactionsService {
    constructor(private readonly dbService: DbService){}
    async addItem(id: number | null = null, name: string, type: string, quantity: number, pricePerUnit: number) {
        if (id === null) id = 1
        const items: Items = await this.dbService.getData("./items.json")
        let newitem: Item | undefined = (items.find(item => item.name === name && item.type === type))
        if (!newitem) {
            if (typeof id === "number" && typeof name === "string" && typeof type === "string" && typeof quantity === "number" && typeof pricePerUnit === "number") {
                newitem = {id: id, name, type, quantity, pricePerUnit, hasImage: false}
                items.push(newitem)
                this.dbService.writeData("./items.json", items)
                return "item added"
            } else return {message: "Invalid fields"}
        } else return {message: "item is exist"}
    }

    isSufficientBudget(currentBudget: number, purchases: Purchases): boolean {
        const purchasesCost = purchases.reduce((sumCost, purchase) => {
            const purchaseCost = purchase.quantity * purchase.pricePerUnit
            return sumCost + purchaseCost
        },0)
        if (currentBudget <= purchasesCost) return true
        else return false
    }

    async buyEquipment(purchases: Purchases) {
        const items: Items = await this.dbService.getData("./items.json")
        const results: object[] = []
        let currentBudget: number = await this.dbService.getData("./budget.json") ?? 0
        if (this.isSufficientBudget(currentBudget, purchases)) {
            purchases.forEach(p => {
                const item: Item | undefined = (items.find(item => item.name === p.name && item.type === p.type))
                if (item) {
                    item.quantity += p.quantity
                    currentBudget -= p.quantity * p.pricePerUnit
                    results.push({id: item.id, newQuantity: item.quantity, spent: p.quantity * p.pricePerUnit})
                } else {
                    this.addItem(p.id, p.name, p.type, p.quantity, p.pricePerUnit)
                    currentBudget -= p.quantity * p.pricePerUnit
                    results.push({id: p.id, newQuantity: p.quantity, spent: p.quantity * p.pricePerUnit})
                }
            })
        } else return {message: "There is not enough money in the budget for this purchase."}
        this.dbService.writeData("./budget.json", currentBudget)
        return {results: results}
    }
}


