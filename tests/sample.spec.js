const {test, expect} = require('@playwright/test');
test("My First test", async function ({page}){
expect(12).toBe(12)
});

test("My Second test", async function ({page}) {
expect(100).toBe(101);
});

test("My Third Test", async function({page}){
    expect(2.0).toBe(2.0);
});

test("My Fourth Test Case", async function({page}){
    expect("Rubal").toContain("dayle");
})

test("fifth test case", async function({page}){
    expect(true).toBeTruly()
});

test("six test case", async function({page}){
    expect(false).toBeFalsy()
})

test("seven test case", async function({page}){
    expect("Rubal Dayle").inclueds("Dayle").toBeTruly()
})