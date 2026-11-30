exports.up = function (knex) {
    return knex.schema.alterTable("maintenance", function (table) {
        // Show the maintenance on its status pages before it starts
        table.boolean("show_upcoming").notNullable().defaultTo(false);
    });
};

exports.down = function (knex) {
    return knex.schema.alterTable("maintenance", function (table) {
        table.dropColumn("show_upcoming");
    });
};
