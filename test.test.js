import {capitalize} from "./capitalize.js"
import {reverseString} from "./reverse.js"
import { caesarCipher } from "./cipher.js"
import { analyzeArray } from "./analyze.js"



test("Capitalize", () => {
    expect(capitalize("xenoblade")).toStrictEqual("Xenoblade")
})

test("Reverse String", () => {
   
    expect(reverseString("xyz")).toStrictEqual("zyx")
})

test("CaesarCipher's  String", () => {
   
    expect(caesarCipher("xyz", 3)).toEqual("abc")
})
test("Cipher's case", () => {
   
    expect(caesarCipher("HeLLo", 3)).toEqual("KhOOr")
})


test("Cipher's speical char", () => {
   
    expect(caesarCipher("Hello, World!", 3)).toEqual("Khoor, Zruog!")
})

test("Analyze", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toStrictEqual({
                average: 4,
                min: 1,
                max: 8,
                length: 6
                })
})
