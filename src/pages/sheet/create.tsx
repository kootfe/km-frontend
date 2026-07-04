import testSheet from '../../test.json';
import { type Sheet } from '../../shared/sheet/sheet';
import { dice } from '../../shared/dice';

export default function crt_sheet() {
    let sh = testSheet as Sheet[];
    return <div className='main-section'>
        {sh.map(fl => (
            <SheetField key={fl.name} field={fl} outer='base' />
        ))
        }
        <button onClick={() => buildJsonFromTemplateToValues(testSheet as Sheet[])}>Submut</button>
    </div>
}

/*
 * id to get value later ;-;
 */
function SheetField({ field, outer }: { field: Sheet, outer: string }) {
    switch (field.type) {
        case "section":
            return <div>
                <h1>{field.name} - Start - {outer}</h1>
                <div className="section">
                    {
                        (field.data as Sheet[]).map(ch => (
                            <SheetField key={ch.name} field={ch} outer={`${outer}.${field.name}`} />
                        ))
                    }
                </div>
                <h1>{field.name} - End</h1>
            </div>
        case "string":
        case "dice":
            return <div className='sheet-inp sheet-inp-string'>
                <p>
                    {field.name}:
                    <input id={`${outer}.${field.name}`} type='text' />
                    {outer}.{field.name}
                </p>
            </div>
        case "int":
            return <div className='sheet-inp sheet-inp-int'>
                <p>
                    {field.name}:
                    <input id={`${outer}.${field.name}`} type='number' />
                    {outer}.{field.name}
                </p>
            </div>
        case "maxedInt":
            return <div className='sheet-inp sheet-inp-max-int'>
                <p>
                    {field.name} (value/max):
                    <input id={`${outer}.${field.name}`} type='number' />
                    <input id={`${outer}.${field.name}-max`} type='number' />
                    {outer}.{field.name}
                </p>
            </div>
        case "checkbox":
            return <div className='sheet-inp sheet-inp-box'>
                <p>
                    {field.name}:
                    <input id={`${outer}.${field.name}`} type='checkbox' />
                    {outer}.{field.name}
                </p>
            </div>
        default:
            return (
                <p>{field.name} - {field.type} - {outer}</p>
            )
    }
}

function buildJsonFromTemplateToValues(arr: Sheet[], outer: string = ''): Sheet[] {
    let base_path: string = "base" + outer;
    let obj: Sheet[] = [];

    for (const elm of arr) {
        let current_path = base_path + `.${elm.name}`;
        switch (elm.type) {
            case "string":
                let str_val = (document.getElementById(current_path) as HTMLInputElement).value;
                let str_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: str_val,
                };
                obj.push(str_data);
                break;
            case "dice":
                let dice_val = (document.getElementById(current_path) as HTMLInputElement).value;
                let dice_ = dice(dice_val);
                let dice_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: dice_,
                };
                obj.push(dice_data);
                break;
            case "int":
                let int_val = (document.getElementById(current_path) as HTMLInputElement).value;
                let int_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: parseInt(int_val),
                };
                obj.push(int_data);
                break;
            case "maxedInt":
                let max_val_crnt = (document.getElementById(current_path) as HTMLInputElement).value;
                let max_val_max = (document.getElementById(`${current_path}-max`) as HTMLInputElement).value;
                let max_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: parseInt(max_val_crnt),
                    max: parseInt(max_val_max)
                };
                obj.push(max_data);
                break;
            case 'checkbox':
                let chk_val = (document.getElementById(current_path) as HTMLInputElement).checked;
                let chk_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: chk_val,
                };
                obj.push(chk_data);
                break;
            case 'section':
                let res = buildJsonFromTemplateToValues(elm.data as Sheet[], outer + `.${elm.name}`);
                let sec_data: Sheet = {
                    name: elm.name,
                    type: elm.type,
                    data: res,
                };
                obj.push(sec_data);
                break;
        }
    }

    return obj;
}
