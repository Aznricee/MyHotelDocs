window.SCHEMA = [
{
"name": "bookings",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "guest_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "guests"
},
{
"n": "arrival_date_time",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "departure_date_time",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "room_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "rooms"
},
{
"n": "booking_status_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "booking_statutes"
},
{
"n": "discount_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "discounts"
},
{
"n": "agent_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "sources"
},
{
"n": "company_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "companies"
},
{
"n": "guest_count",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "added_place",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "tour_tax",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "early_check_in",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "late_check_out",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "created_date_time",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "comment",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "tariff_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "tariffs"
},
{
"n": "price",
"t": "NUMERIC(10, 2)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_custom_price",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "color",
"t": "CHAR(10)",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "booking_guest",
"domain": "booking",
"cols": [
{
"n": "booking_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "bookings"
},
{
"n": "guest_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "guests"
}
]
},
{
"name": "booking_marker",
"domain": "booking",
"cols": [
{
"n": "booking_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "bookings"
},
{
"n": "marker_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "markers"
}
]
},
{
"name": "booking_statutes",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "color_hex",
"t": "CHAR(10)",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "markers",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "icon_path",
"t": "VARCHAR(255)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "room_blocks",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": false,
"fk": null
},
{
"n": "room_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "rooms"
},
{
"n": "start_date_time",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "end_date_time",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "comment",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "created_at",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "sources",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "companies",
"domain": "booking",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "rr",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "edrpou",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "bank",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "mfo",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "address",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "email",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "rooms",
"domain": "rooms",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "number",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "roof",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "room_category_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "room_categories"
},
{
"n": "clean",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "room_categories",
"domain": "rooms",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "short_name",
"t": "CHAR(10)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "standart_count_people",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "count_add_place",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "color_hex",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "default_guests",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "tariffs",
"domain": "rooms",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "room_rates",
"domain": "rooms",
"cols": [
{
"n": "tariff_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "tariffs"
},
{
"n": "room_category_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "room_categories"
},
{
"n": "guests_count",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "price",
"t": "NUMERIC(18, 2)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "guests",
"domain": "guests",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "last_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "middle_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "first_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "date_of_birth",
"t": "DATE",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone2",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "email",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "document_number",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "city_of_residence",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "citizenship",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_male",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "black_list",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "discount_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "discounts"
},
{
"n": "comment",
"t": "VARCHAR(150)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone_comment",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone_comment2",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "country_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "countries"
},
{
"n": "document_type_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "document_types"
}
]
},
{
"name": "countries",
"domain": "guests",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(100)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "document_types",
"domain": "guests",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(100)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "short_name",
"t": "VARCHAR(20)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "discounts",
"domain": "guests",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "value",
"t": "REAL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "bills",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "booking_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "bookings"
},
{
"n": "create_date",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_open",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "guest_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "guests"
},
{
"n": "shift_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "shifts"
},
{
"n": "comment",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "added_services",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "bill_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "bills"
},
{
"n": "service_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "services"
},
{
"n": "count",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "price",
"t": "NUMERIC(10, 2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "payment_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "payments"
},
{
"n": "create_date",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "discount_sum",
"t": "NUMERIC(10, 2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_auto_charged",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "services",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "service_type_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "service_types"
},
{
"n": "price",
"t": "NUMERIC(10, 2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_discountable",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "system_code",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "service_types",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "payments",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "bill_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "bills"
},
{
"n": "sum",
"t": "NUMERIC(10, 2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "date_time_payment",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "shift_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "shifts"
},
{
"n": "payment_method_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "payment_methods"
},
{
"n": "worker_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "workers"
},
{
"n": "is_cancelled",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "payment_methods",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_cash",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "refunds",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "payment_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "payments"
},
{
"n": "bill_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "bills"
},
{
"n": "sum",
"t": "NUMERIC(10,2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "reason",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "shift_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "shifts"
},
{
"n": "payment_method_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "payment_methods"
},
{
"n": "worker_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "workers"
},
{
"n": "created_at",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_cancelled",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "cancelled_at",
"t": "DATETIME",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "cancelled_by",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "workers"
}
]
},
{
"name": "refund_items",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "refund_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "refunds"
},
{
"n": "added_service_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "added_services"
},
{
"n": "sum",
"t": "NUMERIC(10,2)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "expenses",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "shift_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "shifts"
},
{
"n": "category_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "expense_categories"
},
{
"n": "sum",
"t": "NUMERIC(10,2)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "details",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "worker_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "workers"
},
{
"n": "created_at",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "updated_at",
"t": "DATETIME",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "updated_by",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "workers"
},
{
"n": "is_deleted",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "created_shift_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "shifts"
},
{
"n": "is_external",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "expense_categories",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(100)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "shifts",
"domain": "finance",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "date",
"t": "DATE",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "date_time_open",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "date_time_close",
"t": "DATETIME",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "worker_open_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "workers"
},
{
"n": "worker_close_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "workers"
},
{
"n": "status",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "workers",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "first_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "middle_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "last_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "role_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "roles"
},
{
"n": "date_of_employment",
"t": "DATE",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "date_of_dismissal",
"t": "DATE",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "is_dismissal",
"t": "BOOL",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "login",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "password",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "roles",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "is_active",
"t": "BOOL",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "permissions",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "adaptive_name",
"t": "VARCHAR(50)",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "role_permission",
"domain": "staff",
"cols": [
{
"n": "role_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "roles"
},
{
"n": "permission_id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": "permissions"
}
]
},
{
"name": "logs",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "booking_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": "bookings"
},
{
"n": "date_time",
"t": "DATETIME",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "worker_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "workers"
},
{
"n": "action_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "actions"
},
{
"n": "entity_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "entities"
},
{
"n": "details",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "actions",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "entities",
"domain": "staff",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "name",
"t": "VARCHAR(50)",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "hotel_info",
"domain": "system",
"cols": [
{
"n": "name",
"t": "TEXT",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "address",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone1",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "phone2",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "owners",
"domain": "system",
"cols": [
{
"n": "fullname",
"t": "TEXT",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "rr",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "edrpo",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "mfo",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "bank",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "address",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "short_name",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "system_settings",
"domain": "system",
"cols": [
{
"n": "setting_key",
"t": "VARCHAR(50)",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "setting_value",
"t": "VARCHAR(255)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "description",
"t": "VARCHAR(255)",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "ui",
"domain": "system",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "user_id",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "header_main",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "header_second",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "booking_active",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "booking_check_in",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "booking_check_out",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "booking_payed",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "background_calendar",
"t": "VARCHAR(9)",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendar_row_height",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendar_col_width",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "shiftHighlightAlpha",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendarLinesColor",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendar_lines_width",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendar_dash_line_color",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "calendar_striped_rows",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "shift_highlight_color",
"t": "INTEGER",
"pk": false,
"nn": false,
"fk": null
}
]
},
{
"name": "saved_reports",
"domain": "system",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "category_id",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": "report_categories"
},
{
"n": "report_name",
"t": "VARCHAR(150)",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "sql_query1",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "sql_query2",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "sql_query3",
"t": "TEXT",
"pk": false,
"nn": false,
"fk": null
},
{
"n": "report_template",
"t": "TEXT",
"pk": false,
"nn": true,
"fk": null
},
{
"n": "requires_period",
"t": "INTEGER",
"pk": false,
"nn": true,
"fk": null
}
]
},
{
"name": "report_categories",
"domain": "system",
"cols": [
{
"n": "id",
"t": "INTEGER",
"pk": true,
"nn": true,
"fk": null
},
{
"n": "category_name",
"t": "VARCHAR(100)",
"pk": false,
"nn": true,
"fk": null
}
]
}
];
