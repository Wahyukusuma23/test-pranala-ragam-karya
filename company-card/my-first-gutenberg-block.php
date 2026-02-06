<?php
/**
 * Plugin Name: My First Gutenberg Block
 */

add_action('init', function () {
    register_block_type(__DIR__);
});
