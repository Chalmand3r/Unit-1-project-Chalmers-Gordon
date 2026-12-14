//an array of multiple insuranceData objects. Broad categories of all main insurance types identified by ID, name, desctiption, coverage and route to categories page.

const insuranceData =[
        {
            id: "health",
            name: "Health and Medical Insurance",
            description: "Provides coverage for medical expenses and health-related services.",
            coverage: "Covers doctor visits, hospital stays, prescription medications, and preventive care.",
            route: "/health"
        },
{
            id: "life",
            name: "Life and Income Protection Insurance",
            description: "Provides financial protection for your family in case of death, disability, or unemployment.",
            coverage: "Covers death benefits, disability income, and unemployment compensation.",
            route: "/life"
        },
        {
            id: "vehicle",
            name: "Auto & Vehicle Insurance",
            description: "Protects you and your vehicle from financial responsibility for damages or injuries in an accident.",
            coverage: "Covers bodily injury, property damage, and liability.",
            route: "/vehicle"
        },
        {
            id: "property",
            name: "Home & Property Insurance",
            description: "Protects your home and belongings from damage or theft.",
            coverage: "Covers structural damage, personal property, and liability.",
            route: "/property"
        },
        {
            id: "liability",
            name: "Personal Liability & Specialty Insurance",
            description: "Provides protection against claims of negligence, accidents, or other incidents that could result in legal action.",
            coverage: "Covers legal defense costs, settlements, and judgments related to liability claims.",
            route: "/liability"
        },
        {
            id: "business",
            name: "Business & Commercial Insurance",
            description: "Provides coverage for businesses against risks such as property damage, liability, and business interruption.",
            coverage: "Covers property damage, liability claims, and business interruption losses.",
            route: "/business"
        }
    ];

export default insuranceData;