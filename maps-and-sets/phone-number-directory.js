function phoneNumberDirectory(phoneNumbers){

    const directory = new Map();

    for(const entry of phoneNumbers){
        const [name, phone] = entry.split(':')

        directory.set(name, phone);
    }

    return directory
}

console.log(phoneNumberDirectory([
    'John:123-456-7890',
    'Adam:123-456-7890',
]))
