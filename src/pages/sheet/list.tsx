import testSheet from '../../test.json';
import { type Sheet } from '../../shared/sheet/sheet';

export default function sheet() {
    let sh = testSheet as Sheet[];
    return <div className='main-section'>
        {sh.map(fl => (
            <SheetField key={fl.name} field={fl} />
        ))
        }
    </div>
}

function SheetField({ field }: { field: Sheet }) {
    switch (field.type) {
        case "section":
            return (
                <div className="section">
                    {
                        (field.data as Sheet[]).map(ch => (
                            <SheetField key={ch.name} field={ch} />
                        ))
                    }
                </div>
            )
        default:
            return (
                <p>{field.name} - {field.type}</p>
            )
    }
}
