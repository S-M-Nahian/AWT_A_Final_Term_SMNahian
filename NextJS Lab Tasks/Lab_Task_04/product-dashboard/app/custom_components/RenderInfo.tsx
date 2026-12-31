type RenderInfoProps = {
    label: string;
}

export default function RenderInfo({ label }: RenderInfoProps)
{
    const time = new Date().toLocaleString("en-GB", {
        timeZone: "Asia/Dhaka"
    });

    return (
        <div>
            <h2>{label}</h2>
            <p>Render Time: {time}</p>
        </div>
    );
}
