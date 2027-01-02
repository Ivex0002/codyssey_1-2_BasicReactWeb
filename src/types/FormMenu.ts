export type FormMenu = Record<
    string,
    {
        validate: (value: string) => boolean;
        message: string;
        type: string;
        placeholder: string;
    }
>;
